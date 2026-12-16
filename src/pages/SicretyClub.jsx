import clubMark from '../assets/sicrety-club-mark.webp'
import {useLocale} from '../i18n/LocaleProvider.jsx';
import sicretyPremiumHero from '../assets/club-editorial/club-hero-premium.webp'
import ClubMembershipPricing from '../components/ClubMembershipPricing'
import GenesisMembership from '../components/GenesisMembership'
import { Link } from 'react-router-dom'
import { useId } from 'react'
import './sicrety-club.css'
import './club-landing-premium.css'

const categories = [
  ['01', 'Women', 'Independent voices and creative expression.', 'women'],
  ['02', 'Men', 'Distinct perspectives and original work.', 'men'],
  ['03', 'Trans Creators', 'Creative voices and individual perspectives.', 'trans'],
  ['04', 'Non-binary', 'Expression beyond traditional categories.', 'nonbinary'],
  ['05', 'Couples', 'Shared stories and creative collaborations.', 'couples'],
  ['06', 'All Creators', 'Every identity is welcome. Discover the full community.', 'all'],
]
const experiences = [
  ['01', 'Creator spaces', 'Discover independent creators and their original digital work.'],
  ['02', 'Live Webcam & Streaming', 'Planned live broadcasts, creative performances and moderated member discussions.'],
  ['03', 'Member content', 'A planned collection of authorized member-only digital releases.'],
  ['04', 'Creator NFTs', 'Original digital collectibles created by participating artists.'],
  ['05', 'Digital marketplace', 'A future marketplace for eligible, authorized non-explicit digital collectibles, with transparent terms and ownership history.'],
  ['06', 'Creator studio', 'Planned tools for publishing and managing creative work.'],
  ['07', 'Private digital rooms', 'Member-only artist talks, workshops and moderated non-explicit broadcasts.'],
  ['08', 'In-person experiences', 'Lawful cultural events, exhibitions, venue visits and non-sexual professional services.'],
  ['09', 'Creator & venue collections', 'Original digital art collections with clearly defined eligible benefits.'],
]
const participants = [
  ['01', 'Independent creators', 'Original creative work and member communities.'],
  ['02', 'Studios & producers', 'Authorized productions and creative collaborations.'],
  ['03', 'Nightclubs & lounges', 'Venue information and lawful entertainment programs.'],
  ['04', 'Events & brands', 'Cultural events, performances and digital collections.'],
  ['05', 'Live broadcasters', 'Creative broadcasts, interviews and community programming.'],
  ['06', 'In-person professionals', 'Non-sexual professional activities such as photography, styling and workshops.'],
]
const passes = [
  ['Member', 'Private club membership'], ['Creator', 'Creative community membership'],
  ['Business', 'Business membership'], ['Venue', 'Venue membership'],
  ['Studio', 'Production community membership'], ['Collector', 'Digital collection membership'],
]
// V036: approved numbered editorial images; remaining slots stay reserved.
const editorialPhotos = {
  "01": new URL("../assets/club-editorial/01.webp", import.meta.url).href,
  "02": new URL("../assets/club-editorial/02.webp", import.meta.url).href,
  "03": new URL("../assets/club-editorial/03.webp", import.meta.url).href,
  "04": new URL("../assets/club-editorial/04.webp", import.meta.url).href,
  "05": new URL("../assets/club-editorial/05.webp", import.meta.url).href,
  "06": new URL("../assets/club-editorial/06.webp", import.meta.url).href,
  "07": new URL("../assets/club-editorial/07.webp", import.meta.url).href,
  "08": new URL("../assets/club-editorial/08.webp", import.meta.url).href,
  "09": new URL("../assets/club-editorial/09.webp", import.meta.url).href,
  "10": new URL("../assets/club-editorial/10.webp", import.meta.url).href,
  "11": new URL("../assets/club-editorial/11.webp", import.meta.url).href,
  "12": new URL("../assets/club-editorial/12.webp", import.meta.url).href,
  "13": new URL("../assets/club-editorial/13.webp", import.meta.url).href,
  "14": new URL("../assets/club-editorial/14.webp", import.meta.url).href,
  "15": new URL("../assets/club-editorial/15.webp", import.meta.url).href,
  "16": new URL("../assets/club-editorial/16.webp", import.meta.url).href,
}
function PhotoSlot({ number, ratio, label }) {const {t:tr}=useLocale();
  const photo = editorialPhotos[number]
  if (photo) return <div className="clean-photo" style={{border:0,background:"transparent",aspectRatio:"auto",overflow:"hidden"}}><img src={photo} alt="" loading={number === "01" ? "eager" : "lazy"} decoding="async" style={{display:"block",width:"100%",height:"auto",aspectRatio:"auto",objectFit:"contain"}} /></div>
  return <div className="clean-photo" style={{aspectRatio:ratio}} role="img" aria-label={`Reserved photograph ${number}: ${label}`}><span className="clean-slot-number">PHOTO {number}</span><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/></svg><strong>{tr(label)}</strong><small>{ratio.replace('/', ':')}</small></div>
}
export default function SicretyClub() {const {t:tr}=useLocale();
 const titleId = useId()
 return <main className="sicrety-club-clean" aria-labelledby={titleId}>
  <section className="clean-panel clean-hero club-premium-hero"><div className="clean-copy"><span className="clean-kicker">SICRETY CLUB / PRIVATE MEMBERSHIP</span><h1 id={titleId}>Beyond Desire.<br/><em>Beyond Ordinary.</em></h1><p>A planned NFT-powered private membership club for creative expression, digital collectibles, live creative broadcasts and lawful cultural experiences. All adult identities are welcome.</p><div className="clean-actions"><Link className="club-primary-login" to="/club/login">Club Login ↗</Link><a href="#club-experiences">Explore experiences</a><a href="#club-pricing">Membership</a></div><small>18+ · Pre-launch · Membership not yet available</small></div><div className="clean-photo" style={{border:0,background:"transparent",aspectRatio:"auto",overflow:"hidden"}}><img src={sicretyPremiumHero} alt="SICRETY Club campaign" loading="eager" decoding="async" style={{display:"block",width:"100%",height:"auto",aspectRatio:"auto",objectFit:"contain"}} /></div></section>
  <section id="club-experiences" className="club-premium-experiences" aria-labelledby="club-experience-heading">
   <header><div><span className="clean-kicker">THREE MEMBERSHIPS · ONE COMMUNITY</span><h2 id="club-experience-heading">Find your <em>experience.</em></h2></div><p>Explore our fictional previews. No wallet required.</p></header>
   <nav aria-label="Club experience navigation" className="club-premium-grid">
    {[["Member","01","Connect, share and discover."],["Creator","02","Publish, build your audience and showcase your work."],["Business","03","Manage your team, venues and professional services."]].map(([role,index,description])=><Link key={role} className="club-premium-card" to={`/club/${role.toLowerCase()}`}><span className="club-premium-index">{index} / EXPERIENCE</span><h3>{tr(role)}</h3><p>{tr(description)}</p><span className="club-premium-link">Explore preview <span aria-hidden="true">↗</span></span></Link>)}
   </nav>
   <small>18+ · Demonstration only · No live accounts or transactions</small>
  </section>
  <ClubMembershipPricing/><div id="genesis-membership"><GenesisMembership context="club"/></div><section id="club-discover" className="clean-section"><header><span className="clean-kicker">THE CREATOR EDIT</span><h2>Discover <em>exclusive creators.</em></h2><p>All adult identities and orientations are welcome. Categories are optional and self-described. No profiles are live yet.</p></header><div className="clean-gallery">{categories.slice(0,5).map(([number,title,description,key],i)=><article key={key}><PhotoSlot number={String(i+2).padStart(2,'0')} ratio="4/5" label={title}/><h3>{tr(title)}</h3><p>{tr(description)}</p></article>)}</div></section>
  <section className="clean-section" id="club-live"><header><span className="clean-kicker">LIVE &amp; IN PERSON</span><h2>Discover <em>live experiences.</em></h2><p>Planned creative programming and cultural experiences for verified adult members. Services are not available yet.</p></header><div className="clean-duo"><article className="clean-panel"><PhotoSlot number="14" ratio="16/9" label="Live Webcam &amp; Streaming — 1600 × 900 px"/><div className="clean-copy"><span className="clean-kicker">LIVE WEBCAM &amp; STREAMING</span><h2>Connect live.</h2><p>Non-explicit creative broadcasts, interviews, workshops and member-only programming, with consent and moderation controls.</p></div></article><article className="clean-panel"><PhotoSlot number="15" ratio="16/9" label="In-person experiences — 1600 × 900 px"/><div className="clean-copy"><span className="clean-kicker">IN-PERSON EXPERIENCES</span><h2>Beyond the screen.</h2><p>Lawful cultural events, exhibitions, venue visits and non-sexual professional services such as photography and styling.</p></div></article></div></section>
  <section className="clean-panel clean-split"><PhotoSlot number="07" ratio="16/9" label="All creators / community"/><div className="clean-copy"><span className="clean-kicker">ALL CREATORS</span><h2>Every identity.<br/><em>One club.</em></h2><p>Planned member profiles, followers, posts, reactions and community conversations, inside a private club rather than a public social network.</p><p>Illustrative editorial spaces, not actual member profiles.</p></div></section>
  <section className="clean-section"><header><span className="clean-kicker">THE EXPERIENCE</span><h2>One club. <em>More possibilities.</em></h2></header><div className="clean-feature-grid">{experiences.map(([number,title,description])=><article key={number}><span className="clean-index">{number}</span><h3>{tr(title)}</h3><p>{tr(description)}</p></article>)}</div></section>
  <section className="clean-panel clean-split"><div className="clean-copy"><span className="clean-kicker">THE VENUE EDIT</span><h2>Different worlds.<br/><em>One club.</em></h2><p>Planned spaces for independent creators, studios, businesses and lawful entertainment venues.</p><div className="clean-lines">{participants.map(([number,title,description])=><div key={number}><strong>{tr(title)}</strong><p>{tr(description)}</p></div>)}</div></div><PhotoSlot number="08" ratio="16/9" label="Nightclubs & lounges"/></section>
  <section id="club-membership" className="clean-panel clean-split"><PhotoSlot number="09" ratio="16/9" label="Members only / access"/><div className="clean-copy"><span className="clean-kicker">THE DIGITAL KEY</span><h2>Your NFT.<br/><em>Your access.</em></h2><p>Proposed renewable NFT memberships for verified adults. Ownership alone does not establish age or guarantee privacy.</p><div className="clean-tags">{[7,30,90,180,365].map(n=><span key={n}>{n} days</span>)}</div><small>Concept only · No purchases or minting available</small></div></section>
  <section className="clean-section"><header><span className="clean-kicker">MEMBERSHIP CONCEPT</span><h2>A pass for <em>every purpose.</em></h2></header><div className="clean-pass-grid">{passes.map(([title,description])=><article key={title}><img src={clubMark} alt=""/><small>SICRETY CLUB</small><h3>{title} Pass</h3><p>{tr(description)}</p></article>)}</div></section>
  <section className="clean-panel clean-split"><div className="clean-copy"><span className="clean-kicker">DIGITAL OWNERSHIP</span><h2>More than <em>a collectible.</em></h2><div className="clean-lines"><div><strong>Membership NFT</strong><p>Renewable club access.</p></div><div><strong>Creator NFT</strong><p>Authorized non-explicit digital art and collectibles.</p></div><div><strong>Utility NFT</strong><p>Eligible merchandise and lawful event benefits.</p></div></div></div><PhotoSlot number="10" ratio="16/9" label="Digital art collections"/></section>
  <section className="clean-duo"><article className="clean-panel"><PhotoSlot number="11" ratio="4/3" label="VIP benefits"/><div className="clean-copy"><h2>Exclusive benefits.</h2><p>Proposed perks for eligible merchandise, digital art and lawful cultural events.</p></div></article><article className="clean-panel"><PhotoSlot number="12" ratio="16/9" label="Creative spotlight"/><div className="clean-copy"><h2>SICRETY Boost.</h2><p>Clearly labelled sponsored visibility for eligible non-explicit creative work and lawful events. Separate from EROS consensus.</p></div></article></section>
  <section className="clean-panel clean-split" id="club-marketplace"><PhotoSlot number="16" ratio="16/9" label="NFT Marketplace — 1600 × 900 px"/><div className="clean-copy"><span className="clean-kicker">NFT MARKETPLACE</span><h2>Discover. Collect.<br/><em>Own.</em></h2><p>A planned marketplace for authorized non-explicit digital art and eligible collectibles, with transparent ownership and transfer terms. Trading is not available yet.</p></div></section>
  <section className="clean-section" id="club-ecosystem"><header><span className="clean-kicker">THE NFT ECOSYSTEM</span><h2>From membership to <em>digital ownership.</em></h2><p>Proposed features subject to security, eligibility and moderation review before launch.</p></header><div className="clean-feature-grid"><article><span className="clean-index">01</span><h3>NFT Marketplace</h3><p>Discover and exchange eligible digital art and collectibles, with clear rights and transfer terms.</p></article><article><span className="clean-index">02</span><h3>Creator Dashboard</h3><p>Manage approved creative profiles, collections and eligible benefits.</p></article><article><span className="clean-index">03</span><h3>Collection Utility</h3><p>Define transparent membership periods, eligible merchandise benefits and lawful event access.</p></article><article><span className="clean-index">04</span><h3>Member Wallet</h3><p>View planned membership status, renewal dates and eligible digital collectibles.</p></article><article><span className="clean-index">05</span><h3>Community</h3><p>Follow creative updates and participate in moderated member conversations.</p></article><article><span className="clean-index">06</span><h3>Safety &amp; Rights</h3><p>Age and identity verification, consent, reporting, content rights and clear restrictions before launch.</p></article></div></section>
  <section className="clean-panel clean-split"><div className="clean-copy"><span className="clean-kicker">HOW IT WORKS</span><h2>Your journey.<br/><em>Your membership.</em></h2><div className="clean-lines"><div><strong>01 · Verify eligibility</strong><p>Complete required adult eligibility and identity checks.</p></div><div><strong>02 · Choose a membership</strong><p>Explore proposed renewable NFT passes and their terms.</p></div><div><strong>03 · Discover creative work</strong><p>Explore authorized collections, creative programming and eligible cultural experiences.</p></div><div><strong>04 · Manage your access</strong><p>Review membership duration, renewal terms and applicable benefits.</p></div></div></div><div className="clean-copy"><span className="clean-kicker">PRE-LAUNCH</span><h3>Built for responsible digital ownership.</h3><p>Membership, minting, payments, marketplace trading and live services are not available. NFT ownership does not establish identity, guarantee privacy or confer rights beyond published terms.</p><div className="clean-actions"><a href="#club-membership">Explore membership</a><a href="#club-live">Explore experiences</a></div></div></section>
  <section className="clean-panel clean-strip"><div><span className="clean-kicker">DIGITAL ECONOMY</span><h2>Powered by SICRETY.</h2><p>Planned SICY and USDX support. No payments or guaranteed earnings.</p></div><div className="clean-tags"><span>SICY</span><span>USDX</span><span>NFT</span></div></section>
  <section className="clean-panel clean-split"><div className="clean-copy"><span className="clean-kicker">BUILT AROUND RESPECT</span><h2>Privacy. Consent.<br/><em>Inclusion.</em></h2><p>Adult eligibility, consent safeguards, moderation and reporting must be in place before member services open. No paid sexual service listings or bookings.</p><a className="clean-link" href="#club-membership">Explore membership ↗</a></div><PhotoSlot number="13" ratio="16/9" label="Closing editorial"/></section>
  <footer className="clean-footer"><span>SICRETY CLUB · 18+ · PRE-LAUNCH</span><Link to="/">Club Login ↗</Link></footer>
 </main>
}
