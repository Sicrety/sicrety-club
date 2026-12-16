import test from 'node:test'
import assert from 'node:assert/strict'
import { SICRETY_DEPLOYMENT, deploymentFor } from '../src/config/sicrety-deployment.mjs'
test('preview contains no active network or contract', () => {
 assert.equal(SICRETY_DEPLOYMENT.mode,'preview')
 for (const key of ['testnet','mainnet']) {
   const { contracts, currency, currencyName, ...network } = deploymentFor(key)
   assert.equal(currency, key === 'testnet' ? 'tSICY' : 'SICY')
   assert.ok(currencyName)
   assert.ok(Object.values(network).every(x=>x===null))
   assert.ok(Object.values(contracts).every(x=>x===null))
   assert.ok(Object.isFrozen(contracts))
 }
 assert.notEqual(deploymentFor('testnet'),deploymentFor('mainnet'))
 assert.throws(()=>deploymentFor('constructor'))
 assert.equal(SICRETY_DEPLOYMENT.walletConnectProjectId,null)
})
