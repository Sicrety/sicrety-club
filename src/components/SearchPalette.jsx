import {useLocale} from '../i18n/LocaleProvider.jsx';
import { useEffect, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const items = [
  ['SICY Genesis Sale', 'Planned Mainnet liquidity formation · no purchases available', '/genesis-sale'],
  ['SICRETY Draw', '25-symbol draw game · preview', '/draw'],
  ['SICRETY Draw Liquidity', 'Planned module · inactive', '/platform/draw-liquidity'],
  ['SICRETY Platform', 'Application previews; services pending deployment', '/platform'],
  ['SICRETY Testnet', 'First public network · Chain ID pending', '/testnet'],
  ['SICRETY Swap', 'Preview · native asset and tUSDX', '/platform/swap'],
  ['Liquidity', 'Pool management · deployment pending', '/platform/liquidity'],
  ['Token Factory', 'ERC-20 creation · deployment pending', '/platform/factory'],
  ['Testnet Faucet', 'Test assets · public faucet pending', '/platform/faucet'],
  ['Network Status', 'Public endpoints pending', '/status'],
  ['EROS Consensus', 'Work, eligibility and producer coordination', '/eros'],
  ['Mining', 'Download, verify and participate', '/mining'],
  ['Run a Node', 'P2P and independent infrastructure', '/nodes'],
  ['Developers', 'EVM, JSON-RPC and tooling', '/developers'],
  ['SICRETY Mainnet', 'Production network after public validation', '/mainnet'],
  ['Native Asset', 'Mainnet and Testnet native assets', '/native-asset'],
  ['Security', 'Official domains, wallets and release verification', '/security'],
  ['Releases', 'SICRETY binaries pending', '/releases'],
  ['Documentation', 'Protocol and network references', '/docs'],
  ['Whitepaper', 'SICRETY protocol paper pending', '/whitepaper'],
  ['Community', 'Official GitHub and community information', '/community'],
  ['About', 'SICRETY project principles', '/about'],
]

export default function SearchPalette({ open, onClose }) {const {t:tr}=useLocale();
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  useEffect(() => { if (open) setQuery('') }, [open])
  const results = useMemo(() => items.filter(([title, text]) => `${title} ${text} ${tr(title)} ${tr(text)}`.toLowerCase().includes(query.toLowerCase())), [query,tr])
  if (!open) return null
  return (
    <div className="search-backdrop" onMouseDown={onClose}>
      <div className="search-palette" onMouseDown={(event) => event.stopPropagation()}>
        <div className="search-input"><Search size={18} /><input autoFocus placeholder="Search SICRETY…" value={query} onChange={(event) => setQuery(event.target.value)} /><button onClick={onClose}><X size={17} /></button></div>
        <div className="search-results">{results.map(([title, text, to]) => <button key={to} onClick={() => { onClose(); navigate(to) }}><span><b>{tr(title)}</b><small>{tr(text)}</small></span><em>↵</em></button>)}</div>
        <div className="search-help">Search the official network, protocol, platform and documentation.</div>
      </div>
    </div>
  )
}
