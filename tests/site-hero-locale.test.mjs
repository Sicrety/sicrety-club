import test from 'node:test'
import assert from 'node:assert/strict'
import {LANGUAGES,translate} from '../src/i18n/locale.mjs'
import {heroDictionaries} from '../src/i18n/hero-translations.mjs'
test('each additional locale has seven hero translations',()=>{for(const [id] of LANGUAGES){if(['en','pt-BR','es'].includes(id))continue;assert.equal(heroDictionaries[id].size,7);for(const [key,value] of heroDictionaries[id]){assert.ok(value);assert.equal(translate(id,key),value)}}})
