import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog,searchMarket,toggleFavorite,previewOffer,marketAdapter} from '../src/club/marketplace.mjs'
test('NFT catalog preserves membership reference prices and media slots',()=>{assert.equal(catalog.length,9);assert.deepEqual(searchMarket({category:'Membership'}).map(x=>x.priceCents),[1500,5000,50000]);assert.equal(searchMarket({category:'Collectible',maxCents:2500}).length,2)})
test('favorites and draft offers never submit live transactions',async()=>{const id=catalog[0].id;assert.deepEqual(toggleFavorite([],id),[id]);assert.deepEqual(toggleFavorite([id],id),[]);assert.equal(previewOffer(id,100).submitted,false);assert.throws(()=>previewOffer(id,-1));for(const action of ['buy','mint','submitOffer'])await assert.rejects(marketAdapter[action]())})
