import {useState,useEffect,useRef} from 'react'
import {ArrowDown,ChevronDown,Search,X,CheckCircle2,Wallet,Settings2,ArrowUpRight,Plus} from 'lucide-react'
import {PLATFORM_NETWORKS} from '../config/platform'
import SicretySlippageSettings from './SicretySlippageSettings'
import {useSicretySlippage} from '../hooks/useSicretySlippage'
const filterSwapTokens=(tokens,query,other)=>tokens.filter(t=>t.key!==other?.key&&`${t.name} ${t.symbol}`.toLowerCase().includes(query.toLowerCase().trim()))
const tokenKey=t=>t?.key
function TokenLogo({ token }) {
  if (token?.logo) {
    return <span className="sicrety-token-logo"><img src={token.logo} alt={`${token.symbol} logo`} /></span>
  }
  return <span className="sicrety-token-logo sicrety-token-logo-fallback">{token?.symbol?.slice(-1) || '?'}</span>
}

function TokenSelector({ token, tokens, open, onToggle, onClose, onSelect, onImportToken, otherToken }) {
  const [query, setQuery] = useState('')
  const [importing, setImporting] = useState(false)
  const rootRef = useRef(null)
  const candidates = filterSwapTokens(tokens, query, otherToken)

  useEffect(() => {
    if (!open) {
      setQuery('')
      return undefined
    }

    const handlePointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        onClose?.()
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])
  const normalized = query.trim()
  const canImport = Boolean(onImportToken) && /^0x[0-9a-fA-F]{40}$/.test(normalized)
    && !tokens.some((item) => !item.native && item.address?.toLowerCase() === normalized.toLowerCase())

  async function handleImport() {
    if (!canImport || !onImportToken) return
    setImporting(true)
    try {
      const imported = await onImportToken(normalized)
      if (imported) {
        onSelect(tokenKey(imported))
        setQuery('')
      }
    } finally {
      setImporting(false)
    }
  }

  return (
    <div className="sicrety-token-selector" ref={rootRef}>
      <button
        type="button"
        className="sicrety-token-button"
        onClick={onToggle}
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <TokenLogo token={token} />
        <span><b>{token?.symbol || 'Select token'}</b><small>{token?.name || 'SICRETY Network'}</small></span>
        <ArrowDown size={15} />
      </button>

      {open && (
        <>
          <button
            type="button"
            className="sicrety-token-backdrop"
            onClick={onClose}
            aria-label="Close token selector"
          />

          <div className="sicrety-token-menu" role="dialog" aria-label="Select token">
            <div className="sicrety-token-menu-head">
              <div><b>Select token</b><small>SICRETY Network</small></div>
              <button
                type="button"
                className="sicrety-token-menu-close"
                onClick={onClose}
                aria-label="Close token selector"
              >
                ×
              </button>
            </div>
            <div className="sicrety-token-search">
            <Search size={14} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search symbol, name or 0x address" autoFocus />
          </div>
          {candidates.map((item) => (
            <button key={item.key} type="button" onClick={() => onSelect(item.key)}>
              <TokenLogo token={item} />
              <span><b>{item.symbol}</b><small>{item.imported ? `${shortAddress(item.address)} · imported token` : item.discovered ? `${shortAddress(item.address)} · live pool token` : item.description}</small></span>
            </button>
          ))}
          {canImport && <button className="sicrety-token-import-action" type="button" disabled={importing} onClick={handleImport}><Search size={14} /><span><b>{importing ? 'Reading token…' : 'Import contract'}</b><small>{shortAddress(normalized)}</small></span></button>}
          {!candidates.length && !canImport && <p>No listed token matches. Contract import is available only after network activation.</p>}
          <p>Tokens shown here are preview assets until network contracts are configured.</p>
          </div>
        </>
      )}
    </div>
  )
}

export default function SicretySwapPanel({networkKey='testnet',variant='platform'}){
 const network=PLATFORM_NETWORKS[networkKey]||PLATFORM_NETWORKS.testnet
 const tokens=network.tokens
 const [reverse,setReverse]=useState(false),[amount,setAmount]=useState(''),[openSelector,setOpenSelector]=useState(null)
 const {slippageBps,setSlippageBps,slippageLabel}=useSicretySlippage()
 const fromToken=tokens[reverse?1:0],toToken=tokens[reverse?0:1]
 const choose=(key,side)=>{setReverse(side==='from'?key===tokens[1].key:key===tokens[0].key);setOpenSelector(null);setAmount('')}
 return <div className={`product-panel product-swap sicrety-swap-panel sicrety-swap-panel--${variant}`}>
 <div className="sicrety-swap-toolbar"><div><strong>Swap</strong><small>{network.name} · Pre-launch</small></div><span>{network.status}</span></div>
 <div className="sicrety-swap-field"><div className="sicrety-swap-field-label"><label>From</label><small>Balance —</small></div><div className="sicrety-swap-field-main"><TokenSelector token={fromToken} tokens={tokens} open={openSelector==='from'} otherToken={null} onToggle={()=>setOpenSelector(openSelector==='from'?null:'from')} onClose={()=>setOpenSelector(null)} onSelect={key=>choose(key,'from')}/><div className="sicrety-swap-amount"><input inputMode="decimal" value={amount} onChange={e=>{if(/^\d*(?:\.\d*)?$/.test(e.target.value))setAmount(e.target.value)}} placeholder="0.00" aria-label="Amount to swap"/><small>{fromToken.native?'Native asset':'18 decimals'}</small></div></div></div>
 <div className="sicrety-swap-direction"><button type="button" onClick={()=>{setReverse(v=>!v);setAmount('')}} aria-label="Switch tokens"><ArrowDown size={16}/></button></div>
 <div className="sicrety-swap-field"><div className="sicrety-swap-field-label"><label>To</label><small>Estimated output</small></div><div className="sicrety-swap-field-main"><TokenSelector token={toToken} tokens={tokens} open={openSelector==='to'} otherToken={null} onToggle={()=>setOpenSelector(openSelector==='to'?null:'to')} onClose={()=>setOpenSelector(null)} onSelect={key=>choose(key,'to')}/><div className="sicrety-swap-amount"><input value="" readOnly placeholder="—" aria-label="Estimated received amount"/><small>{toToken.native?'Native asset':'18 decimals'}</small></div></div></div>
 <div className="sicrety-swap-settings"><SicretySlippageSettings slippageBps={slippageBps} setSlippageBps={setSlippageBps} triggerText={`Slippage ${slippageLabel}%`}/></div><button className="sicrety-swap-action" type="button" disabled>Deployment pending</button><p className="sicrety-swap-disclaimer">Preview only. No live quotes, balances or transactions are available.</p></div>
}
