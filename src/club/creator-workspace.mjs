import {MEMBER_GROUPS} from './member-nav.mjs';
import {PRO_TABS} from './creator-pro.mjs';
export function creatorGroups(){
 const source=[['Creator workspace',['Creator Dashboard','Analytics','Creator Studio','My Showcase','Media Manager','Exclusive Content']],['Audience',['My Plans','Subscribers','Benefits','Marketing']],['Professional services',['My Services','Availability','Presence','Manage Bookings']],['Live & events',['Live Studio']],['Creator Web3',['Web3 Studio','Payment Assets','Earnings']],['Professional account',['Professional Settings']],...MEMBER_GROUPS];
 const available=new Set([...source.flatMap(([,ts])=>ts),...PRO_TABS]);
 const preferred=[...source.slice(0,4),['Finance & Web3',['Wallet','Earnings','Web3 Studio','Payment Assets','Marketplace','My NFTs']],...MEMBER_GROUPS.filter(([g])=>g==='Social'||g==='Discover'),['Account',['Professional Settings','Subscriptions','Privacy','Settings']]];
 const used=new Set();const result=preferred.map(([g,ts])=>[g,ts.filter(t=>available.has(t)&&!used.has(t)&&(used.add(t),true))]).filter(([,ts])=>ts.length);
 const remaining=[...available].filter(t=>!used.has(t));if(remaining.length)result.push(['Professional tools',remaining]);return result;
}
export function creatorMetrics(s={},p={},stories=[],media=[]){return {posts:(s.posts||[]).filter(x=>x.author==='Alex Morgan').length,media:media.length,stories:stories.length,followers:(s.followers||[]).length,subscribers:(p.subscribers||[]).length,plans:(p.plans||[]).filter(x=>x.active).length,services:(p.services||[]).filter(x=>x.active).length,assets:(p.assets||[]).length};}
