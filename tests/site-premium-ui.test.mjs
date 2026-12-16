import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {LANGUAGES,translate} from '../src/i18n/locale.mjs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
test('settings reuses existing preferences and network state',()=>{const shell=read('src/components/SicretyPinkShell.jsx'),settings=read('src/components/HeaderSettings.jsx');assert.match(shell,/<HeaderSettings network=\{platformNetwork\} onNetwork=\{setPlatformNetwork\}/);assert.match(settings,/setLocale\(e.target.value\)/);assert.match(settings,/onNetwork\(e.target.value\)/);assert.match(settings,/applyTheme\(value,document.documentElement,storage\)/);assert.match(settings,/aria-expanded=\{open\}/);assert.match(settings,/Escape/);assert.match(shell,/onClick=\{onWallet\}/)})
test('new settings labels resolve in all supported locales',()=>{for(const [id] of LANGUAGES){if(id==='en')continue;assert.notEqual(translate(id,'Settings'),'Settings',id);assert.ok(translate(id,'Dark mode'),id)}})
test('shared presentation overrides keep preview transactions disabled',()=>{assert.match(read('src/main.jsx'),/import '\.\/premium-ui.css'/);const css=read('src/premium-ui.css');assert.match(css,/\.platform-product-shell\.shell/);assert.match(css,/border:0!important;background:transparent!important/);assert.match(css,/\.sicrety-swap-action:disabled/);assert.match(read('src/components/SicretySwapPanel.jsx'),/type="button" disabled>Deployment pending/);assert.match(css,/prefers-reduced-motion/)})
