import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CLUB_MEMBERSHIP_PRICES, sicyEquivalent } from '../src/config/club-membership-pricing.mjs'
test('standard prices are distinct from Genesis eligibility',()=>{
 assert.deepEqual(CLUB_MEMBERSHIP_PRICES.map(t=>[t.price,t.genesisMinimum]),[[15,5],[50,20],[500,200]])
})
test('SICY simulation handles invalid exchange rates',()=>{
 assert.equal(sicyEquivalent(15,.3),50)
 assert.ok(Math.abs(sicyEquivalent(500,.3)-1666.6666666666667)<1e-9)
 for(const rate of [0,-1,NaN,Infinity]) assert.equal(sicyEquivalent(15,rate),null)
})
test('Club shows pricing with purchases disabled',()=>{
 assert.match(readFileSync(new URL('../src/pages/SicretyClub.jsx',import.meta.url),'utf8'),/<ClubMembershipPricing\/>/)
 assert.match(readFileSync(new URL('../src/components/ClubMembershipPricing.jsx',import.meta.url),'utf8'),/<button type="button" disabled>/)
})
