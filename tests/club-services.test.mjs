import test from 'node:test'
import assert from 'node:assert/strict'
import {CREATOR_SERVICES,filterServices,creatorServiceAdapter} from '../src/club/services.mjs'
test('professional catalog filters by modality, budget and availability',()=>{assert.deepEqual(filterServices(CREATOR_SERVICES,{mode:'Online',maxCents:3000,availableOnly:true}).map(s=>s.id),['workshop']);assert.equal(filterServices(CREATOR_SERVICES,{mode:'In person',city:'Lisbon'}).length,0)})
test('quotes use integer cents and live operations fail closed',async()=>{const q=await creatorServiceAdapter.quote('photo');assert.equal(q.amountCents,15000);assert.equal(q.currency,'USDX');assert.equal(q.payable,false);await assert.rejects(creatorServiceAdapter.quote('art'));await assert.rejects(creatorServiceAdapter.reserve());await assert.rejects(creatorServiceAdapter.pay())})
