import test from 'node:test'
import assert from 'node:assert/strict'
import {initialBusiness,updateProfessional,addLocation,managementAdapter} from '../src/club/business-center.mjs'
test('business management updates prices without mutating initial team',()=>{const s=initialBusiness(),t=updateProfessional(s,'b1',{priceCents:12345,available:false});assert.equal(t.team[0].priceCents,12345);assert.equal(t.team[0].available,false);assert.equal(s.team[0].priceCents,10000);assert.throws(()=>updateProfessional(s,'b1',{priceCents:-1}))})
test('fictional locations and disabled live management',async()=>{const s=initialBusiness();assert.equal(addLocation(s,{name:'Demo',city:'Lisbon',country:'Portugal',hours:'10–18'}).locations.length,2);assert.throws(()=>addLocation(s,{}));await assert.rejects(managementAdapter.save());await assert.rejects(managementAdapter.payout())})
