import {MEMBER_GROUPS} from './member-nav.mjs';
import {PRO_TABS} from './creator-pro.mjs';
export function creatorGroups(){
 const groups=[['Creator workspace',['Creator Dashboard','Analytics','Creator Studio','My Showcase','Media Manager','Exclusive Content']],['Audience',['My Plans','Subscribers','Benefits','Marketing']],['Professional services',['My Services','Availability','Presence','Manage Bookings']],['Live & events',['Live Studio']],['Creator Web3',['Web3 Studio','Payment Assets','Earnings']],['Professional account',['Professional Settings']]];
 const seen=new Set(groups.flatMap(([,tabs])=>tabs));
 const result=[groups[0],...MEMBER_GROUPS.filter(([g])=>g==='Social'||g==='Discover'),...groups.slice(1),...MEMBER_GROUPS.filter(([g])=>g==='Web3'||g==='Account')];
 const used=new Set(result.flatMap(([,tabs])=>tabs));
 const remaining=PRO_TABS.filter(t=>!used.has(t));
 if(remaining.length)result.push(['Professional tools',remaining]);
 return result;
}
export function creatorMetrics(s={},p={},stories=[],media=[]){return {posts:(s.posts||[]).filter(x=>x.author==='Alex Morgan').length,media:media.length,stories:stories.length,followers:(s.followers||[]).length,subscribers:(p.subscribers||[]).length,plans:(p.plans||[]).filter(x=>x.active).length,services:(p.services||[]).filter(x=>x.active).length,assets:(p.assets||[]).length};}
