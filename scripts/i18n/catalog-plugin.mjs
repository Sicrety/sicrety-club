import fs from 'node:fs';
import path from 'node:path';
import {LANGUAGES} from '../../src/i18n/locale.mjs';
import {validTranslation} from '../../src/i18n/catalog-validation.mjs';
const ENTRY='virtual:sicrety-catalogs', PREFIX='virtual:sicrety-catalog/';
const locales=LANGUAGES.map(([id])=>id).filter(id=>id!=='en');
export function catalogPlugin(){
 const filename=path.resolve('src/i18n/auto-generated.json');let snapshot=null;
 return {name:'sicrety-locale-catalogs',
  buildStart(){snapshot=null;this.addWatchFile(filename);},
  resolveId(id){if(id===ENTRY||id.startsWith(PREFIX)&&locales.includes(id.slice(PREFIX.length)))return '\0'+id;},
  load(id){if(id==='\0'+ENTRY)return `export default {${locales.map(locale=>`${JSON.stringify(locale)}:()=>import(${JSON.stringify(PREFIX+locale)})`).join(',')}};`;
   if(!id.startsWith('\0'+PREFIX))return;
   const locale=id.slice(PREFIX.length+1);if(!locales.includes(locale))return;
   this.addWatchFile(filename);snapshot??=JSON.parse(fs.readFileSync(filename,'utf8'));
   const safe=Object.fromEntries(Object.entries(snapshot[locale]??{}).filter(([key,value])=>validTranslation(key,value)));
   return `export default JSON.parse(${JSON.stringify(JSON.stringify(safe))});`;
  },
  handleHotUpdate(ctx){if(path.resolve(ctx.file)!==filename)return;snapshot=null;for(const id of [ENTRY,...locales.map(l=>PREFIX+l)]){const mod=ctx.server.moduleGraph.getModuleById('\0'+id);if(mod)ctx.server.moduleGraph.invalidateModule(mod);}ctx.server.ws.send({type:'full-reload',path:'*'});return [];}
 };
}
