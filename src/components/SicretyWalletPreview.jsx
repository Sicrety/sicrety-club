import clubMark from '../assets/sicrety-club-mark.webp'
import { useEffect, useRef } from 'react'
import { Wallet, QrCode, ShieldCheck, X } from 'lucide-react'
import { usePlatformNetwork } from '../hooks/usePlatformNetwork'
import { NETWORKS } from '../config/networks'

export default function SicretyWalletPreview({ open, onClose }) {
  const { platformNetwork } = usePlatformNetwork()
  const network = NETWORKS[platformNetwork]
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    if (!node) return
    if (open && !node.open) node.showModal()
    if (!open && node.open) node.close()
  }, [open])
  return <dialog ref={dialog} className="sicrety-wallet-preview" aria-labelledby="sicrety-wallet-title" onCancel={onClose} onClose={onClose}>
    <header><img src={clubMark} alt=""/><button type="button" autoFocus onClick={onClose} aria-label="Close wallet dialog"><X size={20}/></button></header>
    <h2 id="sicrety-wallet-title">Connect wallet</h2>
    <p>{network.name} · Pre-launch</p>
    <div className="sicrety-wallet-method"><Wallet size={22}/><div><strong>MetaMask</strong><small>Browser and mobile wallet</small></div><span>Pending</span></div>
    <div className="sicrety-wallet-method"><QrCode size={22}/><div><strong>WalletConnect</strong><small>Compatible mobile wallets</small></div><span>Pending</span></div>
    <div className="sicrety-wallet-method"><Wallet size={22}/><div><strong>Other EVM wallets</strong><small>Browser extensions</small></div><span>Pending</span></div>
    <p className="sicrety-wallet-warning"><ShieldCheck size={22}/>Wallet connections and transactions are disabled until the official network configuration is verified. No signature or wallet access is requested.</p>
    <button type="button" className="sicrety-wallet-close" onClick={onClose}>Done</button>
  </dialog>
}
