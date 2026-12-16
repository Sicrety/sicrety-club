import { useState } from 'react'
import { Link } from 'react-router-dom'
import { UserRound, House, Compass, Heart, MessageCircle, Wallet, ShieldCheck, CalendarDays, Building2, Image, Video, Users, Briefcase, MapPin, Ticket, Megaphone, ChartNoAxesCombined, Gem, Settings, LayoutDashboard } from 'lucide-react'
import './club-experience.css'
import PersonalPreview from '../club/PersonalPreview'
import SocialCore, {MediaSlot} from '../club/SocialCore'
import {CLUB_MEDIA,SOCIAL_SECTIONS} from '../club/core.mjs'
import photo01 from '../assets/club-editorial/01.webp'
import photo07 from '../assets/club-editorial/07.webp'
import photo08 from '../assets/club-editorial/08.webp'
import photo10 from '../assets/club-editorial/10.webp'
import photo12 from '../assets/club-editorial/12.webp'
import photo13 from '../assets/club-editorial/13.webp'
const shared=['Profile','Feed','Explore','Following','Favorites','Messages','Events','My NFTs','Wallet','Privacy']
const demos={
 member:{name:'Alex Morgan',label:'Member',price:15,initial:'AM',cover:photo01,stats:['128 following','36 favorites','Member preview'],tabs:[...shared,'Live Streams','Discover Venues','My Reservations','Subscriptions'],items:[['Fashion journal','Editorial photography',photo07],['Creative spotlight','Arts and culture',photo08],['Studio Noir','Digital art & culture',photo13]]},
 creator:{name:'Isabella Rose',label:'Creator',price:50,initial:'IR',cover:photo07,stats:['12.8K followers','840 subscribers','126 posts'],tabs:['Creator Studio','Dashboard',...shared,'Photos & Videos','Live Studio','Subscribers','Availability','My Services','Portfolio','Boost','Analytics','Earnings'],items:[['Editorial journal','Fashion and creative photography',photo07],['Studio session','Behind the scenes',photo08],['Creative broadcast','Non-explicit artist talks',photo13]]},
 business:{name:'Velvet Private Lounge',label:'Business',price:500,initial:'VL',cover:photo12,stats:['24.5K followers','32 events','1.2K members'],tabs:['Business Center','Business Directory','Dashboard',...shared,'My Business','Locations','Models & Team','Services','Reservations','Media Gallery','Live Studio','Members','Boost','Analytics','Business Wallet'],items:[['Exclusive Night','Illustrative music event',photo12],['VIP Lounge','Venue presentation',photo10],['Creative showcase','Art and cultural programming',photo13]]}
}
const icons={'Profile':UserRound,'Feed':House,'Explore':Compass,'Following':Users,'Favorites':Heart,'Messages':MessageCircle,'Wallet':Wallet,'Privacy':ShieldCheck,'Events':CalendarDays,'My NFTs':Gem,'Dashboard':LayoutDashboard,'Live Streams':Video,'Discover Venues':MapPin,'My Reservations':Ticket,'Subscriptions':Users,'Photos & Videos':Image,'Live Studio':Video,'Subscribers':Users,'Availability':CalendarDays,'My Services':Briefcase,'Portfolio':Image,'Boost':Megaphone,'Analytics':ChartNoAxesCombined,'Earnings':Wallet,'My Business':Building2,'Locations':MapPin,'Models & Team':Users,'Services':Briefcase,'Reservations':Ticket,'Media Gallery':Image,'Members':Users,'Business Wallet':Wallet}
const panels={
 'Following':[['Fashion & culture','Editorial community'],['Studio Noir','Digital artwork'],['Velvet Lounge','Music and events']],
 'Messages':[['Inbox','No real messages'],['Message requests','Approval required'],['Safety','Block or report controls planned']],
 'Events':[['Creative showcase','Illustrative art exhibition'],['Music night','Illustrative venue event'],['Photography workshop','Illustrative educational event']],
 'My NFTs':[['Membership NFT','Not issued · demonstration'],['Genesis benefits','Eligibility subject to sale rules']],
 'Wallet':[['SICY','Balance unavailable'],['USDX','Balance unavailable'],['Transactions','No real transactions']],
 'Privacy':[['Age verification','18+ verification required before launch'],['Profile visibility','Private by default'],['Message permissions','Requests require approval'],['Block and report','Moderation tools planned']],
 'Live Streams':[['Artist interview','Non-explicit broadcast preview'],['Fashion studio','Behind the scenes']],
 'Discover Venues':[['Velvet Private Lounge','Fictional venue · São Paulo, Brazil'],['Studio Noir','Fictional creative venue']],
 'My Reservations':[['Upcoming','No real bookings'],['History','No real bookings']],
 'Subscriptions':[['Current subscriptions','No real subscriptions'],['Renewals','Not available in preview']],
 'Live Studio':[['Camera and microphone','Disabled in preview'],['Broadcast settings','Non-explicit content only'],['Moderation','Audience controls planned']],
 'Subscribers':[['Audience overview','Illustrative metrics'],['Membership management','No active subscriptions']],
 'Availability':[['Monday – Friday','Example studio hours: 10:00–18:00'],['Calendar','No real appointments']],
 'My Services':[['Editorial photography','Creative studio sessions'],['Fashion modeling','Commercial photography'],['Online workshops','Creative education']],
 'Services':[['Venue rental','Music and cultural events'],['Photography studio','Editorial productions'],['VIP lounge','Hospitality and seating']],
 'Models & Team':[['Creative director','Fictional team role'],['Fashion model','Editorial portfolio role'],['Event host','Hospitality and events'],['Photographer','Media production']],
 'Locations':[['Head office','Fictional commercial location · São Paulo, Brazil'],['Street address / postal code','Not supplied in this demo'],['Map coordinates','Not published'],['Opening hours','Friday–Sunday · 21:00–05:00']],
 'Reservations':[['Venue seating','No real reservations'],['Event capacity','Illustrative only'],['Booking policy','To be defined']],
 'Members':[['Community overview','Illustrative statistics'],['Team permissions','Owner and staff roles planned']],
 'Boost':[['Campaign overview','No active campaigns'],['Placement','Eligible non-explicit content only'],['Budget','Payments unavailable']],
 'Analytics':[['Reach','Illustrative data only'],['Engagement','No live metrics'],['Audience','No real account data']],
 'Earnings':[['Content revenue','Unavailable'],['Service revenue','Unavailable'],['Payouts','Disabled']],
 'Business Wallet':[['SICY','Balance unavailable'],['USDX','Balance unavailable'],['Accounting','No real transactions']],
 'My Business':[['Commercial name','Velvet Private Lounge (fictional)'],['Legal name / registration','Not supplied'],['Category','Private lounge & nightclub'],['Country / State / City','Brazil / São Paulo / São Paulo'],['Commercial address / CEP','Not supplied'],['Opening hours','Friday–Sunday · 21:00–05:00'],['Website / commercial contact','Not supplied'],['Verification','Not verified · demo only']]
}
const galleryTabs=['Feed','Explore','Favorites','Dashboard','Photos & Videos','Portfolio','Media Gallery']
function Details({rows}){return <div className="ce-details">{rows.map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>}
function Experience({role}){
 const d=demos[role]; const [tab,setTab]=useState(d.tabs[0]); const [saved,setSaved]=useState([])
 const toggle=n=>setSaved(s=>s.includes(n)?s.filter(x=>x!==n):[...s,n])
 const items=tab==='Favorites'?d.items.filter(x=>saved.includes(x[0])):d.items
 const profile=role==='business'?panels['My Business']:[['Display name',d.name],['Biography','Fictional editorial community profile'],['Country / City','Brazil / São Paulo (illustrative)'],['Languages','Portuguese · English'],['Visibility','Private information protected'],...(role==='creator'?[['Professional category','Fashion model and creative artist'],['Activity','Online workshops and permitted studio services'],['Verification','Not verified · demo only']]:[])]
 return <main className="ce-shell"><header className="ce-head"><Link to="/club">← Back to Club</Link><span>18+ · FICTIONAL DEMO</span></header><nav className="ce-roles" aria-label="Experience type">{Object.keys(demos).map(r=><Link key={r} to={'/club/'+r} aria-current={r===role?'page':undefined}>{demos[r].label}</Link>)}</nav><div className="ce-cover"><MediaSlot slot={CLUB_MEDIA[role][0]}/></div><section className="ce-profile"><div className="ce-avatar"><MediaSlot slot={CLUB_MEDIA[role][1]}/></div><div><small>SICRETY CLUB · {d.label.toUpperCase()} EXPERIENCE</small><h1>{d.name}</h1><p>Fictional profile · {d.price} USDX membership or equivalent in SICY</p></div></section><div className="ce-stats">{d.stats.map(s=><div key={s}>{s}</div>)}</div><div className="ce-layout"><nav className="ce-tabs" aria-label="Preview sections">{[...d.tabs,...SOCIAL_SECTIONS].map(t=>{const Icon=icons[t]||Settings;return <button key={t} type="button" aria-pressed={t===tab} onClick={()=>setTab(t)}><Icon size={17}/><span>{t}</span></button>})}</nav><section className="ce-content"><div className="ce-section-head"><h2>{tab}</h2><span>PREVIEW</span></div>{(SOCIAL_SECTIONS.includes(tab)||['Creator Studio','Business Center','Business Directory','Models & Team','Services'].includes(tab))?<SocialCore tab={tab} role={role}/>:tab==='Profile'?<Details rows={profile}/>:galleryTabs.includes(tab)?<><div className="ce-grid">{items.map(([n,desc,img])=><article key={n}><MediaSlot slot={CLUB_MEDIA[role][2+d.items.findIndex(item=>item[0]===n)]}/><div><h3>{n}</h3><p>{desc}</p><button type="button" aria-pressed={saved.includes(n)} onClick={()=>toggle(n)}>{saved.includes(n)?'♥ Saved':'♡ Save preview'}</button></div></article>)}{!items.length&&<p>No saved previews yet.</p>}</div>{tab==='Dashboard'&&<Details rows={role==='business'?panels['My Business']:profile}/>}</>:<Details rows={panels[tab]||[['Status','Feature planned for launch']]}/>}<p className="ce-panel-note">Illustration only. No real accounts, messages, bookings, broadcasts, payments or verification.</p></section></div><footer className="ce-note">18+ · Fictional profiles and illustrative statistics · Editorial images do not identify account owners. Only lawful non-sexual services and non-explicit content are permitted in this preview.</footer></main>
}
export default function ClubExperience({role}){return ['member','creator','business'].includes(role)?<PersonalPreview key={role} role={role}/>:<Experience key={role} role={role}/>}
