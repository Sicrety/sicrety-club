// Public demo configuration only. Never place credentials here.
export const CLUB_MODE = 'demo'
export const CLUB_INTEGRATION = Object.freeze({apiBase:null,chainId:null,contracts:Object.freeze({}),liveEnabled:false})
const slot=(name,width,height)=>Object.freeze({name,width,height,ratio:`${width}/${height}`,path:`/club-media/${name}.webp`})
const posts=(role,count)=>Array.from({length:count},(_,i)=>slot(`${role}-post-${String(i+1).padStart(2,'0')}`,1200,1500))
const series=(prefix,count,w,h)=>Array.from({length:count},(_,i)=>slot(`${prefix}-${String(i+1).padStart(2,'0')}`,w,h))
export const CLUB_MEDIA=Object.freeze({
 member:Object.freeze([slot('member-cover',1920,640),slot('member-avatar',800,800),...posts('member',4)]),
 creator:Object.freeze([slot('creator-cover',1920,640),slot('creator-avatar',800,800),...posts('creator',9),slot('creator-live',1280,720),slot('creator-story',1080,1920)]),
 business:Object.freeze([slot('business-cover',1920,640),slot('business-avatar',800,800),...series('business-venue',4,1600,900),...series('business-event',2,1600,900),...series('business-team',3,1200,1500)]),
 marketplace:Object.freeze([...['member','creator','business'].map(r=>slot(`nft-${r}`,1200,1500)),...series('nft-collectible',6,1200,1200)])
})
export const SOCIAL_SECTIONS=Object.freeze(['My Profile','Professional Services','Social Feed','Friends & Following','Friend Messages','Saved Posts','Search','Nearby','Bookings','Stories','Live & Calls','Notifications','Marketplace','Settings','Media slots'])
const directory=Object.freeze([{id:'demo-member',name:'Alex Morgan',role:'member',country:'Brazil',region:'São Paulo',city:'São Paulo'},{id:'demo-creator',name:'Isabella Rose',role:'creator',country:'Brazil',region:'São Paulo',city:'São Paulo'},{id:'demo-business',name:'Velvet Private Lounge',role:'business',country:'Brazil',region:'São Paulo',city:'São Paulo'}].map(Object.freeze))
export const demoClubAdapter=Object.freeze({mode:CLUB_MODE,async searchProfiles({query='',role='',city='',country='',region=''}={}){const norm=v=>String(v).trim().toLowerCase();return directory.filter(p=>(!role||p.role===role)&&[ [p.name,query],[p.city,city],[p.country,country],[p.region,region] ].every(([value,filter])=>norm(value).includes(norm(filter))))},async execute(){throw new Error('Live operation unavailable in demo')}})
