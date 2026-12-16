// Preview-only promotional service credits, not transferable USDX tokens.
export const VRF_CREDIT_CAP_CENTS = 135000
export const VRF_TIERS = Object.freeze(Array.from({length:6},(_,i)=>Object.freeze({sicy:2500*(i+1),purchaseCents:75000*(i+1),percent:5*(i+1)})))
export function vrfCreditForPayment(amount) {
 const value=String(amount).trim()
 if (!/^\d+(?:\.\d{1,2})?$/.test(value)) return null
 const [whole,fraction='']=value.split('.')
 const cents=Number(whole)*100+Number(fraction.padEnd(2,'0'))
 if (!Number.isSafeInteger(cents)||cents<0||cents>60000000) return null
 const percent=VRF_TIERS.reduce((p,t)=>cents>=t.purchaseCents?t.percent:p,0)
 const creditCents=Math.min(VRF_CREDIT_CAP_CENTS,Math.floor(cents*percent/100))
 return {percent,creditCents,results:creditCents}
}
