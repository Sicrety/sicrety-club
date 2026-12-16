import {useLocale} from '../i18n/LocaleProvider'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Droplets } from 'lucide-react'
import '../pages/sicy-sale.css'
import './home-sale-strip.css'
import GenesisSaleProgress from './GenesisSaleProgress'
import { PaymentMark, PaymentChips, saleNetworks, saleAssets } from './SalePaymentMarks'
export default function SicySaleBanner({compact=false}){
 const {t}=useLocale()
 if(compact) return <section className="sicy-home-sale sicy-home-sale-strip" aria-label={t("Planned SICY Genesis Sale")}>
  <div className="sicy-home-sale-brand"><img src="/sicrety-mark.webp" alt="" width="42" height="42"/><div><span className="sicy-home-sale-kicker">{t("MAINNET \u00b7 COMING SOON")}</span><h2>SICY Genesis Sale</h2></div></div>
  <div className="sicy-home-sale-facts"><div><small>{t("Sale allocation")}</small><strong>2,000,000 SICY</strong></div><div><small>{t("Genesis price")}</small><strong>0.30 BSC-USD</strong></div><div><small>{t("Proceeds for liquidity")}</small><strong>100%</strong></div></div>
  <div className="sicy-home-sale-payments"><small>BSC-USD (USDT) · BNB Smart Chain (BEP-20)</small><div className="sicy-home-sale-marks">{[...saleNetworks,...saleAssets].map(name=><span key={name} title={name} aria-label={name} role="img"><PaymentMark name={name}/></span>)}</div></div>
  <div className="sicy-home-sale-action"><Link to="/genesis-sale">{t("Sale details")} <ArrowUpRight size={16}/></Link><small>{t("Purchases not open")}</small></div>
  <GenesisSaleProgress compact/>
 </section>

 return <section className="sicy-sale-banner" aria-label={t("Planned SICY Genesis Sale")}><div className="sicy-sale-icon"><Droplets size={32}/></div><div><span className="sicy-sale-kicker">MAINNET LIQUIDITY · PRE-LAUNCH</span><h2>SICY Genesis Sale</h2><p>2,000,000 SICY · 0.30 BSC-USD per SICY · 100% of proceeds planned for initial liquidity. Planned payments exclusively in Binance-Peg BSC-USD (USDT) on BNB Smart Chain (BEP-20). No purchases available.</p><div className="sale-banner-rails"><div><small>Payment network</small><PaymentChips names={saleNetworks} label="Payment network"/></div><div><small>Payment asset</small><PaymentChips names={saleAssets} label="Payment asset"/></div></div></div><Link className="sicy-sale-link" to="/genesis-sale">Genesis Sale details <ArrowUpRight size={17}/></Link></section>
}
