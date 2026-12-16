import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { THEME_KEY, normalizeTheme, nextTheme, applyTheme } from '../src/config/sicrety-theme.mjs'
const read = p => readFileSync(new URL('../'+p, import.meta.url),'utf8')
test('global theme toggles, persists and tolerates blocked storage',()=>{
 const root={dataset:{}}, saved=new Map(), storage={setItem:(k,v)=>saved.set(k,v)}
 assert.equal(normalizeTheme(null),'light')
 assert.equal(applyTheme(nextTheme('light'),root,storage),'dark')
 assert.equal(root.dataset.sicretyTheme,'dark');assert.equal(saved.get(THEME_KEY),'dark')
 assert.equal(applyTheme(nextTheme('dark'),root,{setItem(){throw Error('blocked')}}),'light')
 assert.equal(root.dataset.sicretyTheme,'light')
})
test('theme is bootstrapped before React and shared by all routes and overlays',()=>{
 assert.match(read('index.html'),/localStorage.getItem\("sicrety-theme"\)/)
 assert.match(read('src/main.jsx'),/import '\.\/sicrety-theme.css'/)
 assert.match(read('src/components/SicretyPinkShell.jsx'),/<HeaderSettings network=/)
 assert.match(read('src/components/HeaderSettings.jsx'),/applyTheme\(value,document.documentElement,storage\)/)
 assert.match(read('src/sicrety-theme.css'),/html\[data-sicrety-theme="dark"\]/)
 for(const p of ['src/styles.css','src/sicrety-pink.css','src/pages/sicrety-club.css','src/pages/club-experience.css','src/pages/sicrety-platform.css','src/pages/sicy-sale.css','src/pages/sicrety-draw.css','src/components/sicrety-footer.css','src/components/club-membership-pricing.css','src/components/genesis-vrf-credit.css'])assert.match(read(p),/var\(--sct-dark-/ ,p)
 assert.match(read('vite.config.js'),/sicrety-logo-dark\.webp/)
})
