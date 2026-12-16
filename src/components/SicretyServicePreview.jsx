import {useLocale} from '../i18n/LocaleProvider.jsx';
import { useState } from 'react'
import { ShieldCheck, Droplets, Lock, Link2 } from 'lucide-react'
import './sicrety-market-preview.css'

const addressOK = value => /^0x[0-9a-fA-F]{40}$/.test(value) && !/^0x0{40}$/i.test(value)
const validCount = value => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 100000

export function SicretyVrfPreview({ networkKey }) {const {t:tr}=useLocale();
  const [tab, setTab] = useState('Request')
  const [count, setCount] = useState('1')
  const [hash, setHash] = useState('')
  const [target, setTarget] = useState('EVM')
  const valid = validCount(count)
  return <section className="sm-preview">
    <div className="sm-preview-hero"><div><span>NATIVE VRF · {networkKey.toUpperCase()} · PRE-LAUNCH</span><h2>Randomness you can verify.</h2><p>Native threshold randomness with public proof verification. Public requests are not yet enabled.</p></div><ShieldCheck size={48}/></div>
    <div className="sm-preview-grid">{[['Delivery target','N+1 · ~5 seconds'],['Capacity target','100,000 results / block'],['Planned price','0.010 USDX / result'],['Proof compatibility','EVM & Solana · planned']].map(([a,b])=><div className="sm-preview-panel" key={a}><small>{tr(a)}</small><strong>{tr(b)}</strong></div>)}</div>
    <div className="sm-preview-tabs">{['Request','Verify proof','Architecture'].map(t=><button key={t} type="button" aria-pressed={tab===t} onClick={()=>setTab(t)}>{tr(t)}</button>)}</div>
    {tab==='Request' && <div className="sm-preview-panel"><h3>Request randomness</h3><div className="sm-preview-fields"><label>Number of results<input inputMode="numeric" value={count} onChange={e=>setCount(e.target.value)} aria-invalid={!valid}/></label><div>Indicative fee (USDX)<strong>{valid ? (Number(count)/100).toFixed(3) : '—'}</strong></div></div>{!valid&&<p>Enter a whole number between 1 and 100,000.</p>}<p>Planned fee paid in {networkKey==='testnet'?'tSICY':'SICY'}; native conversion and actual request limits are not configured. No transaction will be submitted.</p><button type="button" className="sm-preview-action" disabled>Request unavailable · pre-launch</button></div>}
    {tab==='Verify proof' && <div className="sm-preview-panel"><h3>Public proof lookup</h3><div className="sm-preview-fields"><label>Request transaction hash<input value={hash} onChange={e=>setHash(e.target.value)} placeholder="0x…" aria-invalid={!!hash&&!/^0x[0-9a-fA-F]{64}$/.test(hash)}/></label><label>Verification ecosystem<select value={target} onChange={e=>setTarget(e.target.value)}><option>EVM</option><option>Solana</option></select></label></div><p>{hash&&!/^0x[0-9a-fA-F]{64}$/.test(hash)?'Enter a 32-byte hexadecimal request hash.':'Proof lookup and cross-chain verification endpoints are pending.'}</p><button type="button" disabled className="sm-preview-action">Verification unavailable</button></div>}
    {tab==='Architecture' && <div className="sm-preview-panel"><h3>Native threshold VRF</h3><p>Threshold DKG, versioned proofs and key rotation are design requirements. Requests and deliveries must be bound to their chain and domain, with replay and reorganization protection.</p><h3><Link2 size={19}/> EVM &amp; Solana</h3><p>Portable cross-chain proof verification is planned. SICRETY itself executes EVM contracts; Solana execution is not native to this network.</p></div>}
    <div className="sm-preview-lock"><Lock size={18}/> Offline preview. Targets and pricing are planned, not measured public service guarantees.</div>
  </section>
}

export function SicretyFaucetPreview({ networkKey }) {
  const [address,setAddress] = useState('')
  const [asset,setAsset] = useState('native')
  const valid = addressOK(address)
  return <section className="sm-preview"><div className="sm-preview-hero"><div><span>SICRETY · TESTNET FAUCET</span><h2>Start building.</h2><p>Request test assets after the official faucet is configured. Test assets are not redeemable through this preview.</p></div><Droplets size={48}/></div><div className="sm-preview-panel"><h3>Request test assets</h3><div className="sm-preview-fields"><label>Recipient wallet address<input value={address} onChange={e=>setAddress(e.target.value.trim())} placeholder="0x…" aria-invalid={!!address&&!valid}/></label><label>Test asset<select value={asset} onChange={e=>setAsset(e.target.value)}><option value="native">tSICY</option><option value="usdx">tUSDX · planned</option></select></label></div>{address&&<p>{valid?'Address format valid. No ownership or balance check performed.':'Enter a non-zero 20-byte EVM address.'}</p>}<div className="sm-preview-grid"><div className="sm-asset-choice"><img src={asset==='native'?'/sicrety-mark.webp':'/usdx.webp'} alt=""/><strong>{asset==='native'?'tSICY':'tUSDX'}</strong></div><div>Network<strong> {networkKey==='testnet'?'Testnet':'Mainnet — unavailable'}</strong></div><div>Distribution amount<strong> Pending</strong></div><div>Rate limit<strong> Pending</strong></div></div><button type="button" className="sm-preview-action" disabled>Claim unavailable · pre-launch</button></div><div className="sm-preview-lock"><Lock size={18}/> No wallet signature, RPC request or funds transfer occurs in this preview.</div></section>
}
