import {validateOfferPayments} from './club-economy.mjs';
const text=(v,n=120)=>String(v??'').trim().slice(0,n);
export function saveProduct(state,input){
 const id=text(input.id),title=text(input.title),category=text(input.category),description=text(input.description,2000),sku=text(input.sku),locationId=text(input.locationId);
 if(!id||!title||!category)throw Error('Name and category are required');
 if(locationId&&!state.locations?.some(x=>x.id===locationId))throw Error('Unknown location');
 if(sku&&(state.products||[]).some(p=>p.id!==id&&p.sku===sku))throw Error('SKU already exists');
 const raw=String(input.stock??'').trim();if(!/^\d{1,9}$/.test(raw))throw Error('Enter a non-negative whole stock quantity');
 const prices=validateOfferPayments(state,input.paymentPrices);if(!Object.keys(prices).length)throw Error('Set at least one price');
 const cover=input.cover?.url?.startsWith('blob:')?input.cover:null;
 const record={id,title,category,description,sku,locationId,stock:Number(raw),active:!!input.active,paymentPrices:prices,cover};
 return {...state,products:[...(state.products||[]).filter(x=>x.id!==id),record]};
}
export function removeProduct(state,id){if((state.campaigns||[]).some(c=>c.target===`products:${id}`))throw Error('Remove linked campaigns first');return {...state,products:(state.products||[]).filter(x=>x.id!==id)};}
export function visibleProducts(state,owner=false){return (state.products||[]).filter(p=>owner||(p.active&&(!p.locationId||state.locations?.some(l=>l.id===p.locationId&&l.active))));}
