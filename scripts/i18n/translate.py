import argparse
import fcntl
import json
import os
import pathlib
import re
import shutil
import sys
import tempfile
from protection import translate_protected, valid

p=argparse.ArgumentParser()
p.add_argument('--install',action='store_true')
p.add_argument('--locale',action='append')
p.add_argument('--limit',type=int,default=0)
a=p.parse_args()
os.environ.setdefault('ARGOS_DEVICE_TYPE','cpu')
os.environ.setdefault('ARGOS_INTER_THREADS','1')
os.environ.setdefault('ARGOS_INTRA_THREADS','2')
os.environ.setdefault('OMP_NUM_THREADS','2')
from argostranslate import package, translate

base=pathlib.Path('src/i18n/auto-generated.json')
workdir=pathlib.Path('.i18n-work')
workdir.mkdir(exist_ok=True)
legacy=re.compile(r'rabbit|\b(?:t?rab|t?rusd|lcq|lqc|workseats?|9280|0x2440)\b',re.I)
codes={'pt-BR':'pt','zh-CN':'zh','fil':'tl'}

def save_json(path,value):
    name=None
    try:
        with tempfile.NamedTemporaryFile(mode='w',encoding='utf-8',dir=path.parent,delete=False) as f:
            name=f.name
            json.dump(value,f,ensure_ascii=False,indent=2)
            f.write('\n')
            f.flush()
            os.fsync(f.fileno())
        os.replace(name,path)
    finally:
        if name and os.path.exists(name): os.unlink(name)

def check_space():
    for path,minimum in [('/mnt/e',40),('/mnt/c',8)]:
        if os.path.ismount(path) and shutil.disk_usage(path).free < minimum*1024**3:
            raise RuntimeError(f'LOW_DISK {path}: minimum {minimum} GiB free')
    if shutil.disk_usage('.').free < 4*1024**3:
        raise RuntimeError('LOW_DISK: Linux filesystem needs 4 GiB free')

def main():
    cache=json.loads(base.read_text(encoding='utf-8'))
    work=json.loads((workdir/'inventory.json').read_text(encoding='utf-8'))
    if a.locale and any(x not in work['pending'] for x in a.locale):
        raise RuntimeError('Unknown requested locale')
    available=None
    errors=0
    for locale,keys in work['pending'].items():
        if a.locale and locale not in a.locale:continue
        check_space()
        target=cache.setdefault(locale,{})
        keys=[key for key in keys if not (valid(key,target.get(key)))]
        if not keys:
            print(locale,'already complete',flush=True);continue
        code=codes.get(locale,locale)
        try:
            installed={(x.from_code,x.to_code) for x in package.get_installed_packages()}
            if ('en',code) not in installed:
                if not a.install:raise RuntimeError('Direct model missing; run with --install')
                if available is None:
                    package.update_package_index();available=package.get_available_packages()
                matches=[x for x in available if x.from_code=='en' and x.to_code==code]
                if not matches:raise RuntimeError('No direct model available')
                check_space();package.install_from_path(matches[0].download());check_space()
            langs={x.code:x for x in translate.get_installed_languages()}
            engine=langs['en'].get_translation(langs[code])
            count=0;review=0;dirty=False
            try:
                for i,key in enumerate(keys):
                    if a.limit and count>=a.limit:break
                    if i%25==0:check_space()
                    try:
                        value=translate_protected(key,engine.translate)
                        if value is None or legacy.search(value):
                            review+=1;print('REVIEW',locale,repr(key),flush=True);continue
                        target[key]=value
                        count+=1;dirty=True
                        if count%20==0:
                            save_json(base,cache);dirty=False
                        if count%100==0:print(locale,'progress',count,'of',len(keys),flush=True)
                    except Exception as e:
                        if isinstance(e,OSError):raise
                        errors+=1;print('ERROR',locale,repr(key),str(e),flush=True)
            finally:
                if dirty:save_json(base,cache)
            print(locale,'cached',len(target),'new',count,'review',review,flush=True)
        except OSError:raise
        except Exception as e:
            if str(e).startswith('LOW_DISK'):raise
            errors+=1;print('UNAVAILABLE',locale,str(e),flush=True)
    return 1 if errors else 0

if __name__=='__main__':
    try:
        with (workdir/'translate.lock').open('a') as lock:
            fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
            sys.exit(main())
    except Exception as e:
        print('TRANSLATION_STOPPED:',str(e),file=sys.stderr,flush=True)
        sys.exit(1)
