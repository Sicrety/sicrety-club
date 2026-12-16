import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8')
test('Genesis payment is exclusively BNB Smart Chain BSC-USD with no alternative selectors',()=>{
 const marks=read('components/SalePaymentMarks.jsx'), sale=read('pages/SicyGenesisSale.jsx'), banner=read('components/SicySaleBanner.jsx')
 assert.match(marks,/saleNetworks = \['BNB Smart Chain'\]/)
 assert.match(marks,/saleAssets = \['BSC-USD'\]/)
 for(const s of [marks,sale,banner]) assert.doesNotMatch(s,/USDC|Ethereum|Polygon/)
 assert.doesNotMatch(sale,/setNetwork|setAsset/)
 assert.match(sale,/0\.30 BSC-USD per SICY/)
 assert.match(sale,/600,000 BSC-USD/)
 assert.match(sale,/Purchases unavailable/)
 assert.match(sale,/No payments accepted/)
})
test('BSC-USD sale amounts remain separate from USDX Club prices and VRF credits',()=>{
 assert.match(read('components/GenesisSaleProgress.jsx'),/\{fmt\(target\)\} BSC-USD/)
 assert.match(read('components/GenesisMembership.jsx'),/\{minimum\} BSC-USD/)
 const club=read('components/ClubMembershipPricing.jsx')
 assert.match(club,/\{tier.genesisMinimum\} BSC-USD/)
 assert.match(club,/\{tier.price\}<\/strong> USDX/)
 assert.match(read('components/GenesisVrfCredit.jsx'),/Purchase \(BSC-USD\)/)
 assert.match(read('components/GenesisVrfCredit.jsx'),/Service credit \(USDX equivalent\)/)
})

test('minimum purchase is 5 BSC-USD and default estimate uses it',()=>{
 const sale=read('pages/SicyGenesisSale.jsx')
 assert.match(sale,/useState\('5'\)/)
 assert.match(sale,/Number\(amount\)>=5/)
 assert.match(sale,/min="5" max="600000"/)
 assert.match(sale,/Minimum purchase: 5 BSC-USD/)
 assert.match(sale,/\['Minimum purchase','5 BSC-USD'\]/)
})

test('BSC-USD metadata and supplied payment logo are shown without enabling payment',()=>{
 const sale=read('pages/SicyGenesisSale.jsx'), marks=read('components/SalePaymentMarks.jsx')
 for(const value of ['Binance-Peg BSC-USD','Contract symbol','USDT','Payment chain ID','56','Token decimals','18','0x55d398326f99059fF775485246999027B3197955','Do not send funds']) assert.ok(sale.includes(value),value)
 assert.ok(marks.includes("../assets/bsc-usd.webp"))
 assert.ok(read('main.jsx').includes('https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955'))
 assert.ok(readFileSync(new URL('../src/assets/bsc-usd.webp',import.meta.url)).length>0)
})
