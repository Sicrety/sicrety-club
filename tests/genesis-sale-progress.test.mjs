import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GENESIS_PROGRESS as p} from '../src/config/genesis-sale-progress.mjs'
test('shared pre-launch progress is zero with correct allocation and target',()=>{assert.deepEqual(p,{allocation:2000000,sold:0,remaining:2000000,raised:0,target:600000,percent:0})})
test('Home uses a single sale banner and both pages share progress',()=>{const read=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');const home=read('pages/Home.jsx');assert.equal((home.match(/<SicySaleBanner compact\/>/g)||[]).length,1);assert.ok(!home.includes('genesis-home-choice'));assert.ok(read('components/SicySaleBanner.jsx').includes('<GenesisSaleProgress compact/>'));assert.ok(read('pages/SicyGenesisSale.jsx').includes('<GenesisSaleProgress/>'))})
