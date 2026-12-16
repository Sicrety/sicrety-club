import React from 'react'
import bscUsdLogo from '../assets/bsc-usd.webp'
export const saleNetworks = ['BNB Smart Chain']
export const saleAssets = ['BSC-USD']
export function PaymentMark({name}) {
 if(name==='BSC-USD') return <img className="sale-payment-mark" src={bscUsdLogo} alt="" width="32" height="32"/>
 const art = {
  'BNB Smart Chain': <><circle cx="16" cy="16" r="16" fill="#F0B90B"/><g fill="white"><path d="m16 5 7 7-3 3-4-4-4 4-3-3zM16 27l-7-7 3-3 4 4 4-4 3 3z"/><path d="m5 16 3-3 3 3-3 3zm16 0 3-3 3 3-3 3zm-8 0 3-3 3 3-3 3z"/></g></>,
 }
 return <svg className="sale-payment-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">{art[name]}</svg>
}
export function PaymentChips({names,value,onChange,label}) {
 return <div className="sale-payment-chips" role="group" aria-label={label}>{names.map(name=>onChange?<button key={name} type="button" className="sale-payment-chip" aria-pressed={value===name} onClick={()=>onChange(name)}><PaymentMark name={name}/><span>{name}</span></button>:<span key={name} className="sale-payment-chip"><PaymentMark name={name}/><span>{name}</span></span>)}</div>
}
