export const ACCESS_LEVELS=['private','members','subscribers','nft'];
export function previewAccess(rule,profile,viewer,professional={}){
 if(viewer==='owner')return true;
 if(!rule||!ACCESS_LEVELS.includes(rule.level)||rule.level==='private'||profile?.visibility!=='public')return false;
 if(viewer==='visitor')return false;
 if(rule.level==='members')return ['member','subscriber','holder'].includes(viewer);
 if(rule.level==='subscribers')return viewer==='subscriber'&&(professional.plans||[]).some(p=>p.id===rule.ref&&p.active&&p.exclusive);
 if(rule.level==='nft')return viewer==='holder'&&(professional.assets||[]).some(a=>a.id===rule.ref&&['nft','collection'].includes(a.type));
 return false;
}
