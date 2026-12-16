import fs from 'node:fs';
import {inventory} from './engine.mjs';
import {hasTranslation} from '../../src/i18n/locale.mjs';
import {qualityIssue,validProtected} from './validation.mjs';
import protection from '../../src/i18n/protection-pattern.json' with {type:'json'};
const catalog=JSON.parse(fs.readFileSync('src/i18n/auto-generated.json','utf8'));
const keys=inventory(), report={};let errors=0;
for(const [lang,rows] of Object.entries(catalog)){
 const loops=[],unchanged=[],invalid=[];
 for(const [key,value] of Object.entries(rows)){
  const issue=qualityIssue(key,value);if(issue)loops.push({key,issue});
  if(!Object.hasOwn(keys,key)||hasTranslation(lang,key))continue;
  if(!validProtected(key,value))invalid.push(key);
  if(key===value&&/\p{L}/u.test(key.replace(new RegExp(protection.pattern,'gi'),'')))unchanged.push(key);
 }
 report[lang]={loops,unchanged,invalid};errors+=loops.length;
 console.log(lang,'loops',loops.length,'unchanged candidates',unchanged.length,'invalid protected',invalid.length);
}
fs.mkdirSync('.i18n-work',{recursive:true});fs.writeFileSync('.i18n-work/quality-report.json',JSON.stringify(report,null,2)+'\n');
console.log('QUALITY_LOOPS',errors,'— unchanged candidates require review, including legitimate names and loanwords.');if(errors)process.exitCode=1;
