export const SERVICE_CATEGORIES=Object.freeze(['Photography','Fashion & Modeling','Digital Art','Education','Event Hosting'])
export const SERVICE_MODES=Object.freeze(['Online','In person'])
export const CREATOR_SERVICES=Object.freeze([
 {id:'photo',title:'Professional portrait session',category:'Photography',mode:'In person',priceCents:15000,duration:60,available:true,city:'São Paulo'},
 {id:'workshop',title:'Photography workshop',category:'Education',mode:'Online',priceCents:2500,duration:30,available:true,city:''},
 {id:'art',title:'Digital illustration commission',category:'Digital Art',mode:'Online',priceCents:5000,duration:60,available:false,city:''},
 {id:'fashion',title:'Fashion editorial session',category:'Fashion & Modeling',mode:'In person',priceCents:20000,duration:90,available:true,city:'São Paulo'}
].map(Object.freeze))
export function filterServices(rows,{query='',category='',mode='',maxCents=Infinity,availableOnly=false,city=''}={}){
 const norm=v=>String(v).trim().toLowerCase();return rows.filter(s=>norm(s.title).includes(norm(query))&&(!category||s.category===category)&&(!mode||s.mode===mode)&&s.priceCents<=maxCents&&(!availableOnly||s.available)&&(!city||s.mode==='Online'||norm(s.city).includes(norm(city))))
}
export function quoteService(service){if(!service||!service.available||!Number.isSafeInteger(service.priceCents)||service.priceCents<0)throw new Error('Unavailable demo service');return Object.freeze({serviceId:service.id,currency:'USDX',amountCents:service.priceCents,mode:'demo',payable:false})}
export const creatorServiceAdapter=Object.freeze({async list(filters){return filterServices(CREATOR_SERVICES,filters)},async quote(id){return quoteService(CREATOR_SERVICES.find(s=>s.id===id))},async reserve(){throw new Error('Live reservations unavailable')},async pay(){throw new Error('Live payments unavailable')}})
