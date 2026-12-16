import {useLocale} from '../i18n/LocaleProvider.jsx';
import { Link } from 'react-router-dom'
import { Gem, Sparkles, Building2, ArrowUpRight } from 'lucide-react'
import './genesis-membership.css'

const tiers = [
 {name:'Genesis Member',minimum:5,Icon:Gem,description:'For adult Club members.'},
 {name:'Genesis Creator',minimum:20,Icon:Sparkles,description:'For online creators and lawful, nonsexual in-person experiences.'},
 {name:'Genesis Business',minimum:200,Icon:Building2,description:'For clubs, venues, studios and eligible businesses.'},
]
export default function GenesisMembership({compact=false,context='sale'}) {const {t:tr}=useLocale();
 return <section className={`genesis-membership${compact?' genesis-membership-compact':''}`} aria-label="Proposed Genesis Membership NFT benefit">
  <header className="genesis-membership-header"><div><span className="genesis-membership-kicker">SICRETY CLUB · GENESIS ACCESS</span><h2>Genesis Membership NFTs</h2><p>Proposed membership benefit for eligible SICY purchases, at no additional NFT charge. Alternative to Genesis VRF credits.</p></div>{context!=='sale'&&<Link to="/genesis-sale#genesis-membership">Sale details <ArrowUpRight size={15}/></Link>}{context==='sale'&&<Link to="/club#genesis-membership">Explore Club <ArrowUpRight size={15}/></Link>}</header>
  <div className="genesis-membership-grid">{tiers.map(({name,minimum,Icon,description},i)=><article className={`genesis-membership-tier genesis-tier-${i}`} key={name}><div className="genesis-membership-mark"><Icon size={22} strokeWidth={1.6}/></div><div className="genesis-membership-copy"><h3>{tr(name)}</h3><strong>{minimum} BSC-USD</strong><small>Minimum SICY purchase</small>{!compact&&<p>{tr(description)}</p>}</div></article>)}</div>
  <p className="genesis-membership-note">Proposed eligibility tiers, not separate NFT prices. 100% of sale proceeds planned for initial Mainnet liquidity. Issuance, verification, access duration and final terms remain pending. 18+ · Sale and memberships not open.</p>
 </section>
}
