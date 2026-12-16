import { NETWORKS } from './networks'

export const PLATFORM_DEFAULT_NETWORK = 'testnet'

const previewTokens = (testnet) => [
 {key:'sicrety-native',symbol:testnet?'tSICY':'SICY',name:'SICRETY native asset',native:true,decimals:18,address:null,logo:'/sicrety-mark.webp',description:'Native asset · pre-launch'},
 {key:'usdx-preview',symbol:testnet?'tUSDX':'USDX',name:'USDX · planned',native:false,decimals:18,address:null,logo:'/usdx.webp',description:'Contract pending'},
]
const TOKENS = {testnet:previewTokens(true),mainnet:previewTokens(false)}

function networkStatus(network) {
  if (network.networkLive) return 'LIVE'
  return network.key === 'mainnet' ? 'COMING LATER' : 'PRE-LAUNCH'
}

export const PLATFORM_NETWORKS = Object.fromEntries(
  Object.entries(NETWORKS).map(([key, network]) => [
    key,
    {
      key,
      label: network.shortName.toUpperCase(),
      name: network.name,
      chainId: network.chainId == null ? 'TBA' : String(network.chainId),
      networkLive: network.networkLive,
      walletEnabled: network.walletEnabled,
      status: networkStatus(network),
      showFaucet: key === 'testnet' || Boolean(network.faucetUrl),
      faucetLive: network.publicFaucetReady,
      swapLive: network.platform.swapLive,
      modules: network.platform,
      defaultFrom: 'sicrety-native',
      defaultTo: 'usdx-preview',
      tokens: TOKENS[key],
    },
  ])
)

export function platformModuleLive(networkKey, tool) {
  const network = PLATFORM_NETWORKS[networkKey]
  if (!network) return false
  if (tool === 'faucet') return network.showFaucet && network.faucetLive
  return Boolean(network.modules?.[`${tool}Live`])
}

export function platformModuleStatus(networkKey, tool) {
  const network = PLATFORM_NETWORKS[networkKey]
  if (!network) return 'UNAVAILABLE'
  if (networkKey === 'testnet' && platformModuleLive(networkKey, tool) && (tool === 'swap' || tool === 'liquidity' || tool === 'factory')) return 'TESTNET BETA'
  if (platformModuleLive(networkKey, tool)) return 'LIVE'
  if (networkKey === 'testnet' && tool === 'vrf') return 'PRE-LAUNCH'
  if (networkKey === 'mainnet' && !network.networkLive) return 'COMING LATER'
  return 'PRE-LAUNCH'
}
