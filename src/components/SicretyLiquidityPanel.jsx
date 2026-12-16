import {useState} from 'react'
import {Waves,Droplets,ArrowDown,CheckCircle2} from 'lucide-react'
import {PLATFORM_NETWORKS} from '../config/platform'
import SicretySlippageSettings from './SicretySlippageSettings'
import {useSicretySlippage} from '../hooks/useSicretySlippage'
export default function SicretyLiquidityPanel({networkKey='testnet'}){
 const tokens=PLATFORM_NETWORKS[networkKey].tokens
 const [reverse,setReverse]=useState(false),[mode,setMode]=useState('add'),[a,setA]=useState(''),[b,setB]=useState(''),[lp,setLp]=useState('')
 const {slippageBps,setSlippageBps}=useSicretySlippage();const A=tokens[reverse?1:0],B=tokens[reverse?0:1]
 const ratio=Number(a)>0&&Number(b)>0&&Number.isFinite(Number(b)/Number(a))?Number(b)/Number(a):null
 const edit=setter=>e=>{if(/^\d*(?:\.\d*)?$/.test(e.target.value))setter(e.target.value)}
 return <div className="product-panel sicrety-liquidity-panel"><div className="product-panel-title"><div><Waves size={20}/><span>LIQUIDITY</span></div><b>PRE-LAUNCH</b></div>
 <div className="liquidity-intro"><div><h3>SICRETY Liquidity</h3><p>Prepare a token pair and review your proposed deposit ratio. Public pools and contract import are unavailable before activation.</p></div></div>
 <div className="sicrety-beta-strip liquidity-beta-strip"><CheckCircle2 size={15}/><span>Pool data and fees pending deployment</span></div>
 <section className="sicrety-my-liquidity"><div className="sicrety-my-liquidity-head"><div><span>YOUR LIQUIDITY</span><h3>Liquidity positions</h3></div></div><p>Wallet-based positions are unavailable.</p></section>
 <div className="liquidity-mode-tabs"><button type="button" className={mode==='add'?'active':''} onClick={()=>setMode('add')}>Add liquidity</button><button type="button" className={mode==='remove'?'active':''} onClick={()=>setMode('remove')}>Remove liquidity</button></div>
 <div className="liquidity-pair-selectors">{[A,B].map((t,i)=><label key={i} className="liquidity-token-select"><span className="sicrety-token-logo"><img src={t.logo} alt=""/></span><span><b>{t.symbol}</b><small>{t.name}</small></span><select aria-label={i?'Token B':'Token A'} value={t.key} onChange={()=>{setReverse(v=>!v);setA('');setB('')}}>{tokens.map(x=><option key={x.key} value={x.key}>{x.symbol}</option>)}</select></label>)}</div>
 <div className="sicrety-fee-policy"><span><b>Swap fee</b> Pending</span><span><b>LP fee</b> Pending</span><span><b>Protocol fee</b> Pending</span></div><div className="liquidity-transaction-settings"><span>Transaction protection</span><SicretySlippageSettings slippageBps={slippageBps} setSlippageBps={setSlippageBps}/></div>
 <div className="liquidity-metrics-grid">{['PAIR','RESERVES','YOUR LP'].map(x=><div className="liquidity-metric" key={x}><span>{x}</span><strong>—</strong></div>)}</div>
 <div className="liquidity-form">{mode==='add'?<><div className="liquidity-amount-row"><span>{A.symbol}</span><input inputMode="decimal" value={a} onChange={edit(setA)} placeholder="0.00"/></div><div className="liquidity-plus"><Droplets size={15}/></div><div className="liquidity-amount-row"><span>{B.symbol}</span><input inputMode="decimal" value={b} onChange={edit(setB)} placeholder="0.00"/></div>{ratio!==null&&<div className="sicrety-initial-price-preview"><span>PROPOSED RATIO</span><p>1 {A.symbol} = {ratio.toPrecision(8)} {B.symbol}</p><small>Illustrative ratio, not a live quote.</small></div>}</>:<div className="liquidity-amount-row"><span>LP token</span><input inputMode="decimal" value={lp} onChange={edit(setLp)} placeholder="0.00"/></div>}<button className="sicrety-swap-action" disabled type="button">Deployment pending</button></div><p className="product-disclaimer">Preview only. No pool, fee or balance is verified.</p></div>
}
