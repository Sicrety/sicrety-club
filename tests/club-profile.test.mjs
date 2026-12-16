import test from 'node:test'
import assert from 'node:assert/strict'
import {profileDefaults,updateProfile,publicProfile} from '../src/club/profile.mjs'
test('profile privacy defaults and location opt-in',()=>{const p=profileDefaults('member');assert.deepEqual(publicProfile(p),{name:'Alex Morgan',visibility:'private'});const a=updateProfile(p,{visibility:'public'});assert.equal(publicProfile(a).city,undefined);assert.equal(publicProfile(updateProfile(a,{visibility:'public',locationVisible:true})).city,'São Paulo')})
test('profile validation and bounded text',()=>{const p=profileDefaults('creator');assert.throws(()=>updateProfile(p,{name:' '}));assert.equal(updateProfile(p,{bio:'a'.repeat(600)}).bio.length,500)})
