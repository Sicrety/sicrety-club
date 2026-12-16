import test from 'node:test'
import assert from 'node:assert/strict'
import {LANGUAGES,translate,PLANNED_LOCALES} from '../src/i18n/locale.mjs'
import {homeExtraDictionaries,homeExtraKeys} from '../src/i18n/home-extra.mjs'
test('home statistics and ecosystem cards have explicit translations in all additional locales',()=>{
 for(const lang of PLANNED_LOCALES) for(const key of homeExtraKeys){
 const value=homeExtraDictionaries[lang].get(key);assert.ok(typeof value==='string' && value.trim(),`${lang}: ${key}`);assert.equal(translate(lang,key),value)
 }
 for(const [lang] of LANGUAGES) for(const key of homeExtraKeys) assert.ok(translate(lang,key).trim())
})
