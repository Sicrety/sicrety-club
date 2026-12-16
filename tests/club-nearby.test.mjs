import test from 'node:test'
import assert from 'node:assert/strict'
import {discoverServices,bookingPreview,nearbyAdapter} from '../src/club/nearby.mjs'
test('service discovery respects filters and location without GPS',()=>{const rows=discoverServices({role:'business',gender:'Man',city:'Sao Paulo',mode:'In person',maxCents:12000,availableOnly:true});assert.equal(rows.length,1);assert.equal(rows[0].id,'business-b2');assert.equal(discoverServices({city:'Lisbon',mode:'In person'}).length,0)})
test('booking preview validates calendar and never confirms or pays',async()=>{const now=new Date('2026-12-14T00:00Z');const q=bookingPreview('business-b2','2026-12-18','14:00',now);assert.equal(q.amountCents,12000);assert.equal(q.confirmed,false);assert.equal(q.payable,false);for(const date of ['2026-12-13','2026-02-30'])assert.throws(()=>bookingPreview('business-b2',date,'14:00',now));await assert.rejects(nearbyAdapter.reserve());await assert.rejects(nearbyAdapter.pay())})
