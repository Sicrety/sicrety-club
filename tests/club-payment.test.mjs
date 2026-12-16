import test from 'node:test'
import assert from 'node:assert/strict'
import {paymentPreview,paymentAdapter} from '../src/club/payment.mjs'
test('dual currency previews and rounding',()=>{assert.equal(paymentPreview(15000,'USDX').amount,'150.000000');assert.equal(paymentPreview(15000,'SICY').amount,'500.000000');assert.equal(paymentPreview(1,'SICY').amount,'0.033334');assert.equal(paymentPreview(15000,'SICY',{usdPerSicyMicros:600000}).amount,'250.000000')})
test('invalid quotes and live payments fail closed',async()=>{assert.throws(()=>paymentPreview(100,'SICY',{usdPerSicyMicros:0}));assert.throws(()=>paymentPreview(100,'USDT'));assert.equal(paymentPreview(100,'SICY').payable,false);await assert.rejects(paymentAdapter.pay())})
