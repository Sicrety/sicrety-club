import test from 'node:test'
import assert from 'node:assert/strict'
import {readPreferences,persistPreferences,translate,normalizeZone,formatInstant,LANGUAGES} from '../src/i18n/locale.mjs'
test('locale detection, fallback, persistence and unavailable storage',()=>{
 const map=new Map(), storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}
 assert.deepEqual(readPreferences(storage,'pt-PT','America/Sao_Paulo'),{locale:'pt-BR',timeZone:'America/Sao_Paulo'})
 persistPreferences(storage,{locale:'es',timeZone:'UTC'});assert.deepEqual(readPreferences(storage,'en','Asia/Tokyo'),{locale:'es',timeZone:'UTC'})
 assert.equal(readPreferences({getItem(){throw Error()}},'xx','invalid').locale,'en')
 assert.equal(LANGUAGES.length,20)
})
test('translation keeps unknown keys and protocol names intact',()=>{assert.equal(translate('pt-BR','Home'),'Início');assert.equal(translate('es','Network'),'Red');assert.equal(translate('fr','Home'),'Accueil');assert.equal(translate('es','SICY'),'SICY')})
test('absolute instants preserve timezone and daylight saving',()=>{
 assert.equal(normalizeZone('invalid'),null);assert.equal(normalizeZone('+03:00'),null)
 const options={hour:'2-digit',minute:'2-digit',hourCycle:'h23'}
 assert.equal(formatInstant('2026-12-15T18:00:00Z',{locale:'en',timeZone:'America/New_York'},options),'13:00')
 assert.equal(formatInstant('2026-07-15T18:00:00Z',{locale:'en',timeZone:'America/New_York'},options),'14:00')
 assert.throws(()=>formatInstant('2026-12-15T18:00:00',{locale:'en',timeZone:'UTC'}))
})

test('all listed languages have native labels, flags and translated core navigation',()=>{for(const [id,label,flag] of LANGUAGES){assert.ok(label&&flag);assert.equal(readPreferences(undefined,id,'UTC').locale,id);assert.ok(translate(id,'Connect Wallet'));assert.equal(translate(id,'SICY'),'SICY')}})

 test('ordered browser languages and saved preference',()=>{
 assert.equal(readPreferences(undefined,['sv-SE','ja-JP','en-US']).locale,'ja')
 assert.equal(readPreferences(undefined,['en-GB','pt-BR']).locale,'en')
 assert.equal(readPreferences(undefined,['tl-PH']).locale,'fil')
 assert.equal(readPreferences(undefined,['zh-TW']).locale,'zh-CN')
 assert.equal(readPreferences(undefined,['xx','yy']).locale,'en')
 assert.equal(readPreferences({getItem:()=> 'es'},['pt-BR']).locale,'es')
 assert.equal(readPreferences({getItem:()=> 'invalid'},['de-DE']).locale,'de')
 })
