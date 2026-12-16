import { deploymentFor } from './sicrety-deployment.mjs'

export const TESTNET_LIVE = false
export const MAINNET_LIVE = false

export const NETWORKS = {
  testnet: {
    key: 'testnet',
    name: 'SICRETY Testnet',
    shortName: 'Testnet',
    chainId: deploymentFor('testnet').chainId,
    chainIdHex: deploymentFor('testnet').chainIdHex,
    currency: deploymentFor('testnet').currency || 'TBA',
    currencyName: deploymentFor('testnet').currencyName,
    consensus: 'EROS',
    execution: 'EVM',
    role: 'First public launch',
    status: TESTNET_LIVE ? 'LIVE' : 'PRE-LAUNCH',
    statusTone: 'future',
    description: 'The first public SICRETY network for mining, nodes, wallet integrations, applications and protocol validation before Mainnet.',
    rpcUrl: deploymentFor('testnet').rpcUrl,
    wsUrl: deploymentFor('testnet').wsUrl,
    explorerUrl: deploymentFor('testnet').explorerUrl,
    faucetUrl: deploymentFor('testnet').faucetUrl,

    // Launch/readiness source of truth.
    networkLive: TESTNET_LIVE,
    walletEnabled: false,
    publicRpcReady: false,
    publicWsReady: false,
    publicExplorerReady: false,
    publicFaucetReady: false,

    platform: {
      swapLive: false,
      liquidityLive: false,
      stakingLive: false,
      bridgeLive: false,
      p2pLive: false,
      launchpoolLive: false,
      factoryLive: false,
      vrfLive: false,
    },
  },

  mainnet: {
    key: 'mainnet',
    name: 'SICRETY Mainnet',
    shortName: 'Mainnet',
    chainId: deploymentFor('mainnet').chainId,
    chainIdHex: deploymentFor('mainnet').chainIdHex,
    currency: deploymentFor('mainnet').currency,
    currencyName: deploymentFor('mainnet').currencyName,
    consensus: 'EROS',
    execution: 'EVM',
    role: 'Production network',
    status: MAINNET_LIVE ? 'LIVE' : 'AFTER TESTNET',
    statusTone: 'future',
    description: 'The production SICRETY Chain network that follows successful public Testnet validation and final launch gates.',
    rpcUrl: deploymentFor('mainnet').rpcUrl,
    wsUrl: deploymentFor('mainnet').wsUrl,
    explorerUrl: deploymentFor('mainnet').explorerUrl,
    faucetUrl: deploymentFor('mainnet').faucetUrl,

    // Mainnet remains unavailable until its own launch gate is complete.
    networkLive: MAINNET_LIVE,
    walletEnabled: MAINNET_LIVE,
    publicRpcReady: false,
    publicWsReady: false,
    publicExplorerReady: false,
    publicFaucetReady: false,

    platform: {
      swapLive: false,
      liquidityLive: false,
      stakingLive: false,
      bridgeLive: false,
      p2pLive: false,
      launchpoolLive: false,
      factoryLive: false,
      vrfLive: false,
    },
  },
}

export const NETWORK_LIST = [NETWORKS.testnet, NETWORKS.mainnet]
export const WALLET_NETWORK_LIST = NETWORK_LIST.filter((network) => network.walletEnabled)
