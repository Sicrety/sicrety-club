import test from 'node:test'
import assert from 'node:assert/strict'
import {vrfCreditForPayment,VRF_TIERS} from '../src/config/genesis-vrf-credit.mjs'
test('six exact tiers and individual cap',()=>{
 const expected=[3750,15000,33750,60000,93750,135000]
 VRF_TIERS.forEach((t,i)=>{assert.deepEqual(vrfCreditForPayment(t.purchaseCents/100),{percent:(i+1)*5,creditCents:expected[i],results:expected[i]});assert.equal(vrfCreditForPayment((t.purchaseCents-1)/100).percent,i*5)})
 assert.equal(vrfCreditForPayment('600000').creditCents,135000)
})
test('invalid amounts and rounding',()=>{
 for(const x of ['', '-1','NaN','600000.01','750.001','1e3'])assert.equal(vrfCreditForPayment(x),null)
 assert.equal(vrfCreditForPayment('749.99').creditCents,0)
 assert.equal(vrfCreditForPayment('750.19').creditCents,3750)
})
