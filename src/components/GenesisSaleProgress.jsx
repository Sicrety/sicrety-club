import { GENESIS_PROGRESS } from '../config/genesis-sale-progress.mjs'
const fmt=value=>value.toLocaleString('en-US',{maximumFractionDigits:2})
export default function GenesisSaleProgress({compact=false}){
 const {sold,allocation,raised,target,remaining,percent}=GENESIS_PROGRESS
 return <div className={`genesis-sale-progress${compact?' is-compact':''}`}>
  <div className="genesis-progress-heading"><strong>Sale progress</strong><span>{fmt(percent)}% · Not started</span></div>
  <progress aria-label="Genesis Sale progress" value={sold} max={allocation}/>
  <div className="genesis-progress-stats"><span><small>Sold</small><strong>{fmt(sold)} / {fmt(allocation)} SICY</strong></span>{!compact&&<span><small>Remaining</small><strong>{fmt(remaining)} SICY</strong></span>}<span><small>Raised</small><strong>{fmt(raised)} / {fmt(target)} BSC-USD</strong></span></div>
  <small className="genesis-progress-note">Pre-launch · No purchases accepted. Not live on-chain data.</small>
 </div>
}
