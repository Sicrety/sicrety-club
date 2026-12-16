// Public deployment inventory. Never store private keys or wallet passwords here.
// Preview is intentionally fail-closed; live adapters require a separate review.
const blank = (testnet) => Object.freeze({
  chainId: null, chainIdHex: null, currency: testnet ? 'tSICY' : 'SICY', currencyName: testnet ? 'SICRETY Test Token' : 'SICRETY',
  rpcUrl: null, wsUrl: null, explorerUrl: null, faucetUrl: null,
  genesisHash: null,
  contracts: Object.freeze({ wrappedNative: null, usdx: null, swapFactory: null,
    swapRouter: null, tokenFactory: null, launchpool: null, fxVault: null,
    fxOracle: null, faucetNative: null, faucetUSDX: null, vrfCoordinator: null }),
})
export const SICRETY_DEPLOYMENT = Object.freeze({
  mode: 'preview', testnet: blank(true), mainnet: blank(false),
  siteUrl: null, walletConnectProjectId: null,
})
export function deploymentFor(key) {
  if (key !== 'testnet' && key !== 'mainnet') throw new Error('Unknown SICRETY network')
  return SICRETY_DEPLOYMENT[key]
}
