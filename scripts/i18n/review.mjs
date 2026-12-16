import fs from 'node:fs';
import {inventory} from './engine.mjs';
import {LANGUAGES,hasTranslation} from '../../src/i18n/locale.mjs';
import {validTranslation,qualityIssue} from './validation.mjs';
import protection from '../../src/i18n/protection-pattern.json' with {type:'json'};
const entries=inventory(),catalog=JSON.parse(fs.readFileSync('src/i18n/auto-generated.json','utf8'));
const invariant=/^(?:\.webp|\{\{\d+\}\}-live\.webp|\d+ × \d+ px|Linux|macOS|Windows|James Carter|Sophia Miller|MRT|MTK|NFT · ERC-721|Binance-Peg BSC-USD \(USDT\)|BSC-USD \(USDT\) · BNB Smart Chain \(BEP-20\)|SICRETY CLUB|SICRETY CLUB ·|SICRETY Club \(18\+\))$/u;
const report=[];let invariantCount=0;
for(const [lang] of LANGUAGES){if(lang==='en')continue;for(const [key,locations] of Object.entries(entries)){
 if(hasTranslation(lang,key))continue;const value=catalog[lang]?.[key];
 const missing=!validTranslation(key,value);const unchanged=key===value&&/\p{L}/u.test(key.replace(new RegExp(protection.pattern,'gi'),''));
 if(!missing&&unchanged&&invariant.test(key)){invariantCount++;continue;}
 if(!missing&&!unchanged)continue;
 const area=locations.some(x=>/PrivacyPolicy|TermsConditions|RiskDisclosure|LegalPage/.test(x))?'legal':locations.some(x=>/GenesisSale|SicySale|Finance|Economy|Payment|Pricing/.test(x))?'financial':locations.some(x=>x.includes('src/club/'))?'club':'other';
 report.push({locale:lang,key,reason:missing?(value===undefined?'missing':qualityIssue(key,value)||'protected-values'):'unchanged',area,locations,current:value??null,translation:null});
}}
report.sort((a,b)=>a.locale.localeCompare(b.locale)||a.area.localeCompare(b.area)||a.key.localeCompare(b.key));
fs.mkdirSync('.i18n-work',{recursive:true});fs.writeFileSync('.i18n-work/review-queue.json',JSON.stringify(report,null,2)+'\n');
console.log('REVIEW_QUEUE',report.length,'MISSING_OR_INVALID',report.filter(x=>x.reason!=='unchanged').length,'UNCHANGED_TO_REVIEW',report.filter(x=>x.reason==='unchanged').length,'KNOWN_INVARIANT_UNCHANGED',invariantCount);
