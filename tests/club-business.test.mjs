import test from 'node:test'
import assert from 'node:assert/strict'
import {TEAM,filterTeam,businessQuote,businessAdapter} from '../src/club/business.mjs'
test('business directory combines identity, modality and budget filters',()=>{assert.equal(filterTeam({gender:'Non-binary',mode:'Online',maxCents:8000}).length,1);assert.equal(filterTeam({gender:'Man',maxCents:10000}).length,0);assert.equal(filterTeam({city:'São Paulo',mode:'In person'}).length,2);assert.equal(TEAM.length,3)})
test('business quotes are illustrative and cannot reserve or pay',async()=>{assert.deepEqual(businessQuote('b1'),{professionalId:'b1',amountCents:10000,currency:'USDX',payable:false,mode:'demo'});assert.throws(()=>businessQuote('unknown'));await assert.rejects(businessAdapter.reserve());await assert.rejects(businessAdapter.pay())})
