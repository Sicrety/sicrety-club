import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyPro,removeProItem,removeAsset,saveAsset} from '../src/club/creator-pro.mjs';
import {removeProduct} from '../src/club/business-catalog.mjs';
import {visibleMarketing} from '../src/club/club-marketing.mjs';
test('linked campaigns protect catalog items against deletion',()=>{
 const s={...emptyPro(),plans:[{id:'p'}],services:[{id:'s'}],products:[{id:'q'}],campaigns:['plans:p','services:s','products:q'].map(target=>({target,active:false}))};
 assert.throws(()=>removeProItem(s,'plans','p'),/campaign/);assert.throws(()=>removeProItem(s,'services','s'),/campaign/);assert.throws(()=>removeProduct(s,'q'),/campaign/);
 assert.equal(removeProduct({...s,campaigns:[]},'q').products.length,0);assert.equal(s.products.length,1);
});
test('referenced NFT drafts cannot be deleted or converted into another asset type',()=>{
 const a={id:'n',title:'Access pass',type:'nft',symbol:'PASS',supply:'1'};const s=saveAsset(emptyPro(),a);
 for(const links of [{benefits:[{asset:'n'}]},{financeRows:[{nftRef:'n'}]}]){const linked={...s,...links};assert.throws(()=>removeAsset(linked,'n'),/references/);assert.throws(()=>saveAsset(linked,{...a,type:'token',decimals:18}),/type/);assert.equal(saveAsset(linked,{...a,title:'New title'}).assets[0].title,'New title');}
 assert.equal(removeAsset(s,'n').assets.length,0);
});
test('campaigns cannot expose products from inactive or missing locations',()=>{
 const s={products:[{id:'p',active:true,locationId:'l'}],locations:[{id:'l',active:true}],campaigns:[{target:'products:p',active:true,start:'2026-01-01',end:'2026-12-31'}]};const view=x=>visibleMarketing(x,'campaigns',false,'2026-12-15');assert.equal(view(s).length,1);assert.equal(view({...s,locations:[]}).length,0);assert.equal(view({...s,locations:[{id:'l',active:false}]}).length,0);assert.equal(visibleMarketing({...s,locations:[]},'campaigns',true).length,1);
});
