const META = {
  '/club/login': ['SICRETY Club — Login', 'Choose a membership experience. Authentication and NFT verification are not yet active.'],
  '/club/member': ['SICRETY Club — Member Experience', 'Fictional interactive preview. No live accounts or transactions.'],
  '/club/creator': ['SICRETY Club — Creator Experience', 'Fictional interactive preview. No live accounts or transactions.'],
  '/club/business': ['SICRETY Club — Business Experience', 'Fictional interactive preview. No live accounts or transactions.'],
  '/club': ['SICRETY Club — NFT Membership', 'A planned private digital club for adult creators and NFT members. Pre-launch preview.'],
  '/': ['SICRETY CLUB — Login', 'Private membership preview. Authentication and payments are not active.'],
}

export function metaFor(pathname) {
  pathname = pathname.replace(/\/$/, '') || '/'
  return META[pathname] || ['SICRETY CLUB', 'Private membership preview.']
}

export function canonicalFor(pathname) {
  const base = typeof process !== 'undefined' && process.env?.SICRETY_PAGES === '1' ? '/sicrety-club/' : (import.meta.env?.BASE_URL || '/')
  const route = pathname.replace(/\/$/, '') || '/'
  return base === '/' ? route : base.replace(/\/$/, '') + route
}
