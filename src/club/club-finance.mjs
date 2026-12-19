import {paymentOptions,decimalUnits,formatUnits} from './club-economy.mjs';
export const FINANCE_KINDS=['subscription','service','product','nft-sale','nft-resale','event','expense'];
const clean=(v,n=120)=>String(v??'').trim().slice(0,n);
const rate=v=>{if(!/^\d{1,5}$/.test(String(v))||Number(v)>10000)throw Error('Enter fee in basis points (0–10000)');return BigInt(v)};
export function saveFinance(state,input){
 const id=clean(input.id),date=clean(input.date),kind=input.kind,asset=paymentOptions(state).find(a=>a.id===input.asset);
 if(!id||!FINANCE_KINDS.includes(kind)||!asset||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw Error('Choose valid date, category and asset');
 const gross=decimalUnits(input.amount,asset.decimals), expense=kind==='expense', platform=expense?0n:rate(input.platformBps),staff=expense?0n:rate(input.staffBps);
 if(platform+staff>10000n)throw Error('Combined fees exceed gross amount');
 const p=gross*platform/10000n,s=gross*staff/10000n;
 const membershipRole=input.membershipRole;if(!expense&&!['member','creator','business'].includes(membershipRole))throw Error('Select a simulated membership role');
 const nftRef=clean(input.nftRef,180);if(nftRef&&!(state.assets||[]).some(a=>a.id===nftRef&&['nft','collection'].includes(a.type)))throw Error('Select a known NFT draft');
 if(['nft-sale','nft-resale'].includes(kind)&&!nftRef)throw Error('Select an NFT draft');
 const staffId=expense?"":clean(input.staffId),locationId=clean(input.locationId);if(staffId&&!state.team?.some(x=>x.id===staffId))throw Error("Unknown finance staff");if(locationId&&!state.locations?.some(x=>x.id===locationId))throw Error("Unknown finance location");const row={id,date,kind,...(staffId?{staffId}:{}),...(locationId?{locationId}:{}),asset:asset.id,symbol:asset.symbol,decimals:asset.decimals,gross:String(gross),platform:String(p),staff:String(s),net:String(expense?0n:gross-p-s),expense:String(expense?gross:0n),platformBps:String(platform),staffBps:String(staff),membershipRole:expense?'':membershipRole,nftRef,description:clean(input.description,300),status:'simulation',verified:false,txHash:null};
 return {...state,financeRows:[...(state.financeRows||[]).filter(r=>r.id!==id),row]};
}
export function financeSummary(state,month=''){const groups=new Map();for(const r of state.financeRows||[]){if(r.status!=='simulation'||(month&&!r.date.startsWith(month)))continue;const key=r.asset+':'+r.decimals;let g=groups.get(key);if(!g){g={asset:r.asset,symbol:r.symbol,decimals:r.decimals,gross:0n,platform:0n,staff:0n,net:0n,expense:0n,count:0};groups.set(key,g)}for(const k of ['gross','platform','staff','net','expense'])g[k]+=BigInt(k==='gross'&&r.kind==='expense'?'0':r[k]);g.count++}return [...groups.values()].map(g=>({...g,...Object.fromEntries(['gross','platform','staff','net','expense'].map(k=>[k,formatUnits(g[k],g.decimals)])),balance:(g.net<g.expense?'-':'')+formatUnits(g.net<g.expense?g.expense-g.net:g.net-g.expense,g.decimals)}));}
export function removeFinance(state,id){return {...state,financeRows:(state.financeRows||[]).filter(r=>r.id!==id)}}
