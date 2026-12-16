import clubMark from '../assets/sicrety-club-mark.webp'
import {useLocale} from '../i18n/LocaleProvider.jsx';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { UserRound, Gem, Building2, ArrowUpRight } from 'lucide-react'
import { CLUB_MEMBERSHIP_PRICES, sicyEquivalent } from '../config/club-membership-pricing.mjs'
import './club-membership-pricing.css'

const icons=[UserRound,Gem,Building2]
const format=new Intl.NumberFormat('en-US',{maximumFractionDigits:4})
export default function ClubMembershipPricing(){const {t:tr}=useLocale();
 const [rate,setRate]=useState('0.30')
 return <section id="club-pricing" className="club-pricing" aria-labelledby="club-pricing-title">
  <header><span className="club-pricing-kicker">SICRETY CLUB · MEMBERSHIP PRICING</span><h2 id="club-pricing-title">Your membership. <em>Your choice.</em></h2><p>Planned standard NFT membership prices, payable in USDX or the equivalent in SICY at a validated exchange rate.</p></header>
  <div className="club-pricing-grid">{CLUB_MEMBERSHIP_PRICES.map((tier,i)=>{const Icon=icons[i];const equivalent=sicyEquivalent(tier.price,Number(rate));return <article className={`club-price-card club-price-${i}`} key={tier.name}>
   <div className="club-price-top"><Icon size={26}/><img src={clubMark} alt=""/></div><small>SICRETY CLUB</small><h3>{tr(tier.name)} NFT</h3><p>{tr(tier.description)}</p>
   <div className="club-price-value"><img src="/usdx.webp" alt=""/><strong>{tier.price}</strong> USDX</div><div className="club-price-equivalent"><img src={clubMark} alt=""/>{equivalent===null?'—':format.format(equivalent)} SICY <small>illustrative</small></div>
   <div className="club-price-genesis"><b>Genesis benefit</b><span>Minimum {tier.genesisMinimum} BSC-USD in eligible SICY purchases; no additional NFT charge.</span></div><Link className="club-experience-link" to={`/club/${tier.name.toLowerCase()}`} style={{background:"#C70047",color:"#fff",border:"2px solid #FB025A",minHeight:44,fontWeight:800}}>{tier.name==='Member'?tr('Explore Member Experience'):tier.name==='Creator'?tr('Explore Creator Experience'):tr('Explore Business Experience')} <ArrowUpRight size={16}/></Link><button type="button" disabled>Coming soon</button>
  </article>})}</div>
  <div className="club-pricing-bottom"><div><label htmlFor="club-price-rate">Illustrative SICY price (USDX)</label><input id="club-price-rate" type="number" min="0.000001" step="any" value={rate} onChange={e=>setRate(e.target.value)}/><small>Simulation only. Not a live market quote.</small></div><Link to="/genesis-sale">Explore Genesis Sale <ArrowUpRight size={16}/></Link></div>
  <p className="club-pricing-note">18+ · Pre-launch. Access duration, renewal prices, eligibility and final terms are pending. No purchases or minting available. Genesis benefits are separate from standard membership pricing; one Genesis benefit per wallet.</p>
 </section>
}
