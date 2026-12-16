import {spawnSync} from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
const python=process.env.SICRETY_I18N_PYTHON||path.join(os.homedir(),'.sicrety-translate-venv','bin','python');
function run(cmd,args,env=process.env){const r=spawnSync(cmd,args,{stdio:'inherit',env});if(r.error)throw r.error;return r.status??1;}
const initial=run(process.execPath,['scripts/check-independence.mjs'])||run(process.execPath,['scripts/i18n/inventory.mjs']);if(initial)process.exit(initial);
const result=run(python,['scripts/i18n/translate.py',...process.argv.slice(2)],{...process.env,ARGOS_DEVICE_TYPE:'cpu',ARGOS_INTER_THREADS:'1',ARGOS_INTRA_THREADS:'2',OMP_NUM_THREADS:'2'});
const inventory=run(process.execPath,['scripts/i18n/inventory.mjs']);const independence=run(process.execPath,['scripts/check-independence.mjs']);process.exitCode=result||inventory||independence;
