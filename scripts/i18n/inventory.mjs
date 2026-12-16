import fs from 'node:fs';
import {inventory} from './engine.mjs';
import {LANGUAGES,hasTranslation} from '../../src/i18n/locale.mjs';
import {validTranslation} from './validation.mjs';
const generated=JSON.parse(fs.readFileSync('src/i18n/auto-generated.json','utf8'));
const entries=inventory(),pending={},invalid={},all=Object.keys(entries);
for(const [lang] of LANGUAGES){if(lang==='en')continue;
 const catalog=generated[lang]??{};
 invalid[lang]=all.filter(k=>!hasTranslation(lang,k)&&Object.hasOwn(catalog,k)&&!validTranslation(k,catalog[k]));
 pending[lang]=all.filter(k=>!hasTranslation(lang,k)&&!validTranslation(k,Object.hasOwn(catalog,k)?catalog[k]:undefined));
 console.log(lang,'pending',pending[lang].length,'/',all.length,'invalid cache',invalid[lang].length);
}
fs.mkdirSync('.i18n-work',{recursive:true});const tmp=`.i18n-work/inventory.${process.pid}.tmp`;fs.writeFileSync(tmp,JSON.stringify({entries,pending,invalid},null,2));fs.renameSync(tmp,'.i18n-work/inventory.json');
console.log('INVENTORY_KEYS',all.length,'TOTAL_PENDING',Object.values(pending).reduce((s,x)=>s+x.length,0));
if(process.argv.includes('--check')&&Object.values(pending).some(x=>x.length)){console.error('I18N_PENDING: review missing or invalid translations before publication');process.exitCode=1;}
