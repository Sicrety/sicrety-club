import clubWordmarkLight from '../assets/sicrety-club-wordmark-light.webp'
import clubWordmarkDark from '../assets/sicrety-club-wordmark-dark.webp'
import clubMark from '../assets/sicrety-club-mark.webp'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { UserRound, Gem, Building2, Wallet, LockKeyhole, ArrowUpRight } from 'lucide-react'
import './club-login.css'

const roles = [
 {id:'member', name:'Member', icon:UserRound},
 {id:'creator', name:'Creator', icon:Gem},
 {id:'business', name:'Business', icon:Building2},
]
export default function ClubLogin({walletState,onConnect}) {
 const [role,setRole]=useState('member')
 const [adult,setAdult]=useState(false)
 const account=walletState?.account
 const selected=roles.find(r=>r.id===role)
 return <main className="club-login" aria-labelledby="club-login-title">
  <Link className="cl-back" to="/club">← Back to Club</Link>
  <div className="cl-layout">
   <section className="cl-hero"><div className="cl-brand"><img className="club-login-wordmark club-official-wordmark club-wordmark-light" src={clubWordmarkLight} alt="SICRETY CLUB"/><img className="club-login-wordmark club-official-wordmark club-wordmark-dark" src={clubWordmarkDark} alt="SICRETY CLUB"/></div><div className="cl-editorial"><span className="cl-kicker">THE PRIVATE SOCIAL EXPERIENCE</span><h2>Beyond Desire.<br/><em>Beyond Ordinary.</em></h2><p>A space to connect, express and discover.</p></div><div className="cl-signature"><LockKeyhole size={17}/> Privacy is Freedom. <span>18+</span></div></section>
   <section className="cl-auth"><span className="cl-kicker">WELCOME BACK</span><h1 id="club-login-title">Sign in to Club</h1><p>Choose your account type to continue.</p>
    <div className="cl-grid" role="group" aria-label="Account type">{roles.map(({id,name,icon:Icon})=><button type="button" key={id} className="cl-role" aria-pressed={role===id} onClick={()=>setRole(id)}><Icon size={20}/><span>{name}</span></button>)}</div>
    <label className="cl-age"><input type="checkbox" checked={adult} onChange={e=>setAdult(e.target.checked)}/> I confirm that I am 18 or older.</label>
    <button className="cl-primary" type="button" onClick={onConnect} disabled={!adult||!onConnect}><Wallet size={19}/> {account?'Manage connected wallet':'Connect Wallet'}</button>
    {account&&<p className="cl-wallet">Connected: {String(account).slice(0,6)}…{String(account).slice(-4)} · Not authenticated</p>}
    <small className="cl-status"><LockKeyhole size={14}/> Secure sign-in and NFT verification coming soon.</small>
    <div className="cl-separator"><span>or explore the preview</span></div>
    {adult?<Link className="cl-preview" to={`/club/${role}`}>Continue as {selected.name} <ArrowUpRight size={18}/></Link>:<button className="cl-preview" disabled>Continue as {selected.name} <ArrowUpRight size={18}/></button>}
    <small>Demo access only. No live authentication or payments. Age confirmation is not age verification.</small>
    <p className="cl-join">New to SICRETY? <Link to="/club">Discover the Club</Link></p>
   </section>
  </div>
 </main>
}
