import {useState} from 'react'
import {DEMO_RATE,paymentPreview,PAYMENT_CURRENCIES} from './payment.mjs'
export default function PaymentPreview({cents}){
 const [currency,setCurrency]=useState('USDX');const [rate,setRate]=useState('0.30');
 const micros=Math.round(Number(rate)*1000000);let quote=null;try{quote=paymentPreview(cents,currency,{...DEMO_RATE,usdPerSicyMicros:micros})}catch{}
 return <div className="sc90-summary"><h3>Payment preview</h3><label>Payment currency <select value={currency} onChange={e=>setCurrency(e.target.value)}>{PAYMENT_CURRENCIES.map(c=><option key={c}>{c}</option>)}</select></label><label>Demo SICY / USDX rate <input type="number" min="0.000001" step="0.000001" value={rate} onChange={e=>setRate(e.target.value)}/></label><p>Illustrative rate only · no live price feed connected.</p><strong>{quote?`${quote.amount} ${quote.currency}`:'Quote unavailable'}</strong><p>Reference: {(cents/100).toFixed(2)} USDX · Network fees in SICY not included.</p><button disabled>Pay {currency} — unavailable</button></div>
}
