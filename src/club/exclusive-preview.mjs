export const ACCESS_LEVELS=['private','members','subscribers','nft'];
export function previewAccess(rule,profile,viewer,professional={},post=null){
 if(viewer==='owner')return true;
 if(post&&post.visibility!=='public')return false;
 if(!rule||!ACCESS_LEVELS.includes(rule.level)||rule.level==='private'||profile?.visibility!=='public')return false;
 if(viewer==='visitor')return false;
 if(rule.level==='members')return ['member','subscriber','holder'].includes(viewer);
 if(rule.level==='subscribers')return viewer==='subscriber'&&(professional.plans||[]).some(p=>p.id===rule.ref&&p.active&&p.exclusive);
 if(rule.level==='nft')return viewer==='holder'&&(professional.assets||[]).some(a=>a.id===rule.ref&&['nft','collection'].includes(a.type));
 return false;
}

export function postRuleKey(p){return 'post:'+String(p.id)+':'+String(p.createdAt??'');}
export function cleanRules(input){const result=Object.create(null);if(!input||typeof input!=='object'||Array.isArray(input))return result;for(const [k,v] of Object.entries(input)){if(!k.startsWith('post:')||k.length>500||!v||!ACCESS_LEVELS.includes(v.level))continue;result[k]={level:v.level,ref:typeof v.ref==='string'?v.ref.slice(0,200):''};}return result;}
export function loadRules(raw){try{return cleanRules(JSON.parse(raw||'{}'))}catch{return cleanRules(null)}}
