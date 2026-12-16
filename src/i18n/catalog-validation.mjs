import protection from './protection-pattern.json' with {type:'json'};
const tokens=value=>[...value.matchAll(new RegExp(protection.pattern,'gi'))].map(m=>m[0]).sort();
export function validProtected(key,value){if(typeof value!=='string'||!value.trim())return false;const a=tokens(key),b=tokens(value);return a.length===b.length&&a.every((v,i)=>v===b[i]);}
export function renderTemplate(key,values){return key.replace(/\{\{(\d+)\}\}/g,(_,i)=>String(values[Number(i)]));}

// HTML whitespace is presentation, not part of the translation key.
export function localizeMarkupText(markup,t){return markup.replace(/>([^<>]+)</g,(_,text)=>{const key=text.trim();if(!key)return `>${text}<`;const lead=text.match(/^\s*/u)[0],tail=text.match(/\s*$/u)[0];const escaped=t(key).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');return `>${lead}${escaped}${tail}<`;});}
const words=s=>s.normalize('NFC').toLowerCase().match(/[\p{L}\p{M}\p{N}_]+/gu)??[];
function repeated(s){const a=words(s);for(let n=1;n<=Math.min(12,Math.floor(a.length/3));n++){for(let i=0;i+3*n<=a.length;i++){let equal=true;for(let j=0;j<n;j++){if(a[i+j]!==a[i+n+j]||a[i+j]!==a[i+2*n+j]){equal=false;break;}}if(equal)return true;}}return false;}
export function qualityIssue(key,value){if(typeof value!=='string'||!value.trim())return 'empty';if([...value].length>Math.max(60,[...key].length*5+20))return 'expansion';if(repeated(value)&&!repeated(key))return 'repetition';if(/([\p{L}\p{M}])\1{11,}/u.test(value)&&!(/([\p{L}\p{M}])\1{11,}/u.test(key)))return 'character-loop';return null;}
export function validTranslation(key,value){return validProtected(key,value)&&!qualityIssue(key,value);}
