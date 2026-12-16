export const PAYMENT_CURRENCIES=Object.freeze(['USDX','SICY'])
export const DEMO_RATE=Object.freeze({usdPerSicyMicros:300000,source:'Illustrative genesis reference',mode:'demo'})
export function paymentPreview(cents,currency,rate=DEMO_RATE){
 if(!Number.isSafeInteger(cents)||cents<0||!PAYMENT_CURRENCIES.includes(currency))throw Error('Invalid payment preview');
 if(currency==='SICY'&&(!Number.isSafeInteger(rate?.usdPerSicyMicros)||rate.usdPerSicyMicros<=0))throw Error('SICY quote unavailable');
 const units=currency==='USDX'?BigInt(cents)*10000n:(BigInt(cents)*10000000000n+BigInt(rate.usdPerSicyMicros)-1n)/BigInt(rate.usdPerSicyMicros);
 return Object.freeze({currency,amount:(units/1000000n).toString()+'.'+(units%1000000n).toString().padStart(6,'0'),referenceCents:cents,mode:'demo',payable:false});
}
export const paymentAdapter=Object.freeze({async quote(){return DEMO_RATE},async pay(){throw Error('Live payments unavailable')}})
