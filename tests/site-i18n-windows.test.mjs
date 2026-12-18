import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {autoPlugin} from '../scripts/i18n/engine.mjs';
test('auto i18n accepts both native and Vite-normalized paths and skips its own source',()=>{
 const plugin=autoPlugin(), code='const Demo=()=> <p>Portable interface label</p>';
 for(const id of [path.resolve('src/club/Example.jsx'),path.resolve('src/club/Example.jsx').replaceAll('\\','/')]){
  assert.ok(plugin.transform(code,id)?.includes('SicretyAutoText'));
  assert.ok(plugin.transform(code,id+'?test')?.includes('SicretyAutoText'));
 }
 assert.equal(plugin.transform(code,path.resolve('src/i18n/AutoText.jsx')),null);
 assert.equal(plugin.transform(code,path.resolve('external/Example.jsx')),null);
});
