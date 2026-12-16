const META = {
  '/genesis-sale': ['SICY Genesis Sale — SICRETY', 'Proposed initial sale for Mainnet liquidity formation. No purchases or payments available.'],
  '/draw': ['SICRETY Draw — Game Preview', 'Explore 25 characters and planned verifiable randomness. Pre-launch preview.'],
  '/club/login': ['SICRETY Club — Login', 'Choose a membership experience. Authentication and NFT verification are not yet active.'],
  '/club/member': ['SICRETY Club — Member Experience', 'Fictional interactive preview. No live accounts or transactions.'],
  '/club/creator': ['SICRETY Club — Creator Experience', 'Fictional interactive preview. No live accounts or transactions.'],
  '/club/business': ['SICRETY Club — Business Experience', 'Fictional interactive preview. No live accounts or transactions.'],
  '/club': ['SICRETY Club — NFT Membership', 'A planned private digital club for adult creators and NFT members. Pre-launch preview.'],
  '/': ['SICRETY — Privacy is Freedom.', 'Permissionless EVM Layer 1 powered by EROS Consensus.'],
  '/testnet': ['SICRETY Testnet — Chain ID pending', 'Public testnet configuration and launch information. Wallet access is not enabled.'],
  '/mainnet': ['SICRETY Mainnet — Chain ID pending', 'SICRETY Mainnet is the production network planned after public Testnet validation.'],
  '/eros': ['EROS Consensus — SICRETY', 'Work, eligibility and fair producer selection.'],
  '/mining': ['Mining — SICRETY', 'Mining participation and software release information.'],
  '/nodes': ['Run a Node — SICRETY', 'Independent P2P and RPC infrastructure.'],
  '/developers': ['Developers — SICRETY', 'EVM and JSON-RPC developer resources.'],
  '/docs': ['Documentation — SICRETY', 'Official SICRETY protocol and network documentation.'],
  '/platform': ['SICRETY Platform', 'SICRETY application preview. Transactions are disabled.'],
  '/vrf': ['Native VRF — SICRETY', 'Native verifiable randomness and planned EVM and Solana cross-chain verification.'],
  '/native-asset': ['Native Asset — SICRETY', 'Native asset configuration pending public launch.'],
  '/security': ['Security — SICRETY', 'Official SICRETY domain, wallet and release verification guidance.'],
  '/releases': ['Releases — SICRETY', 'Public software releases and verification information; pending launch.'],
  '/about': ['About SICRETY', 'SICRETY project principles, architecture and public launch model.'],
  '/whitepaper': ['Whitepaper — SICRETY', 'SICRETY protocol documentation pending publication.'],
  '/community': ['Community — SICRETY', 'Official SICRETY GitHub and pending community resources.'],
  '/status': ['Network Status — SICRETY', 'Official SICRETY Testnet RPC, WebSocket, explorer, downloads and planned-service status.'],
  '/privacy-policy': ['Privacy Policy — SICRETY', 'SICRETY privacy policy.'],
  '/terms-and-conditions': ['Terms & Conditions — SICRETY', 'SICRETY terms and conditions.'],
  '/risk-disclosure': ['Risk Disclosure — SICRETY', 'SICRETY network, software and digital-asset risk disclosures.'],
}

export function metaFor(pathname) {
  pathname = pathname.replace(/\/$/, '') || '/'
  if (pathname.startsWith('/platform/')) return ['SICRETY Platform — SICRETY', 'SICRETY Platform preview. Transactions are disabled.']
  return META[pathname] || ['SICRETY', 'SICRETY official network portal.']
}

export function canonicalFor(pathname) {
  return pathname.replace(/\/$/, '') || '/'
}
