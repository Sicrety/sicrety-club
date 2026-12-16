import {useLocale} from '../i18n/LocaleProvider.jsx';
import './sicrety-platform.css'
import SicySaleBanner from '../components/SicySaleBanner'
import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, Coins, Droplets, Factory, Flame, Layers3, Network,
  Repeat2, Rocket, ShieldCheck, Wallet, Waves,
} from 'lucide-react'
import { NETWORKS } from '../config/networks'
import { PLATFORM_NETWORKS, platformModuleStatus } from '../config/platform'
import { usePlatformNetwork } from '../hooks/usePlatformNetwork'
import PlatformNetworkSwitch from '../components/PlatformNetworkSwitch'
import SicretySwapPanel from '../components/SicretySwapPanel'
import SicretyLiquidityPanel from '../components/SicretyLiquidityPanel'
import SicretyTokenFactoryPanel from '../components/SicretyTokenFactoryPanel'
import { SicretyVrfPreview, SicretyFaucetPreview } from '../components/SicretyServicePreview'
import { SicretyLaunchPreview, SicretyFXPreview } from '../components/SicretyMarketPreview'

const tools = {
  'draw-liquidity': { icon: Coins, label: 'SICRETY DRAW LIQUIDITY', title: 'SICRETY Draw Liquidity', intro: 'Planned liquidity module. Contracts, accounting and risk disclosures are pending.' },
  'draw': { icon: ShieldCheck, label: 'SICRETY DRAW', title: 'SICRETY Draw', intro: 'Explore the 25-symbol draw game preview and planned EROS verifiable randomness.' },
  'global-markets': { icon: Coins, label: 'GLOBAL MARKETS', title: 'Global Markets', intro: 'Explore reference markets and world currencies. No live prices.' },
  fx: {
    icon: Coins,
    label: 'GLOBAL FX',
    title: 'FX',
    intro: 'Explore the planned synthetic currency interface. Contracts pending.',
  },
  swap: { icon: Repeat2, label: 'SWAP', title: 'SICRETY Swap', intro: 'Explore the swap interface. Routing and liquidity will activate after deployment.' },
  liquidity: { icon: Waves, label: 'LIQUIDITY', title: 'Liquidity', intro: 'Explore liquidity management. Pool contracts are pending.' },
  launchpool: { icon: Flame, label: 'LAUNCHPOOL', title: 'Launchpool', intro: 'Discover official launch campaigns and participation windows in one place.' },
  factory: { icon: Factory, label: 'TOKEN FACTORY', title: 'Token Factory', intro: 'Prepare ERC-20 token creation. Factory deployment and fees are pending.' },
  vrf: { icon: ShieldCheck, label: 'NATIVE VRF', title: 'Native VRF', intro: 'Native verifiable randomness; public requests pending launch.' },
  bridge: { icon: Layers3, label: 'BRIDGE', title: 'Bridge', intro: 'Move supported assets through official routes when bridge infrastructure is available.' },
  staking: { icon: Coins, label: 'STAKING', title: 'Staking', intro: 'Stake supported assets through the official non-custodial application interface when staking contracts are released.' },
  p2p: { icon: Network, label: 'P2P', title: 'P2P', intro: 'Direct peer-to-peer interaction through the SICRETY application layer when the public service is released.' },
  faucet: {
    icon: Droplets,
    label: 'FAUCET',
    title: 'Faucet',
    intro: 'Test assets for miners, builders and testers when the public faucet is available.'
  },
}

const toolOrder = ['draw', 'draw-liquidity', 'swap', 'liquidity', 'staking', 'bridge', 'p2p', 'vrf', 'factory', 'global-markets', 'fx', 'launchpool', 'faucet']
const testnetToolOrder = ['draw', 'draw-liquidity', 'swap', 'liquidity', 'factory', 'global-markets', 'fx', 'launchpool', 'vrf', 'faucet']


function ToolPanel({ tool, walletState, walletProvider, onConnect, onSwitchNetwork, networkKey, toast }) {const {t:tr}=useLocale();
  if (tool === 'launchpool') return <SicretyLaunchPreview key={networkKey} networkKey={networkKey} />
  if (tool === 'fx' || tool === 'global-markets') return <SicretyFXPreview key={`${networkKey}-${tool}`} networkKey={networkKey} initialTab={tool === 'fx' ? 'fx' : 'other'} />
  if (tool === 'vrf') return <SicretyVrfPreview key={networkKey} networkKey={networkKey} />
  if (tool === 'faucet') return <SicretyFaucetPreview key={networkKey} networkKey={networkKey} />
  if (['draw','draw-liquidity'].includes(tool)) {
    const entry = tools[tool]; const Icon = entry.icon
    return <div className="product-panel"><div className="product-panel-title"><div><Icon size={20}/><span>{tr(entry.label)}</span></div><b>PRE-LAUNCH</b></div><div className="product-empty"><Icon size={34}/><h3>{tr(entry.title)}</h3><p>{tr(entry.intro)}</p><p>Public data and contract interactions are unavailable until SICRETY configuration is verified.</p></div></div>
  }
  const entry = tools[tool]
  const Icon = entry.icon
  const network = PLATFORM_NETWORKS[networkKey] || PLATFORM_NETWORKS.testnet
  const statusText = platformModuleStatus(networkKey, tool)

  if (tool === 'swap') {
    return (
      <SicretySwapPanel
        key={`sicrety-swap-${networkKey}`}
        networkKey={networkKey}
        walletState={walletState}
        walletProvider={walletProvider}
        onConnect={onConnect}
        onSwitchNetwork={onSwitchNetwork}
        toast={toast}
        variant="platform"
      />
    )
  }

  if (tool === 'liquidity') {
    if (networkKey === 'testnet' || networkKey === 'mainnet') {
      return (
        <SicretyLiquidityPanel
          key={networkKey} preview networkKey={networkKey}
          walletState={walletState}
          walletProvider={walletProvider}
          onConnect={onConnect}
          onSwitchNetwork={onSwitchNetwork}
          toast={toast}
        />
      )
    }

    return (
      <div className="product-panel">
        <div className="product-panel-title"><div><Icon size={20} /><span>{tr(entry.label)}</span></div><b>{tr(statusText)}</b></div>
        <div className="product-empty"><Waves size={34} /><h3>No public pools yet.</h3><p>Official {network.name} markets will appear here after contracts and liquidity are activated for this network.</p><button onClick={onConnect}>{walletState?.account ? 'Wallet connected' : 'Connect wallet'}</button></div>
      </div>
    )
  }

  if (tool === 'factory') {
    if (networkKey === 'testnet' || networkKey === 'mainnet') {
      return (
        <SicretyTokenFactoryPanel
          key={networkKey} preview
          walletState={walletState}
          walletProvider={walletProvider}
          onConnect={onConnect}
          onSwitchNetwork={onSwitchNetwork}
          toast={toast}
        />
      )
    }

    return (
      <div className="product-panel">
        <div className="product-panel-title"><div><Icon size={20} /><span>{tr(entry.label)}</span></div><b>{tr(statusText)}</b></div>
        <div className="factory-form">
          <label><span>TOKEN NAME</span><input disabled placeholder="My Token" /></label>
          <label><span>SYMBOL</span><input disabled placeholder="MRT" /></label>
          <div><label><span>DECIMALS</span><input disabled placeholder="18" /></label><label><span>SUPPLY</span><input disabled placeholder="1,000,000" /></label></div>
          <button className="product-action" onClick={onConnect}>{walletState?.account ? 'Factory activates with contracts' : 'Connect wallet to prepare'}</button>
        </div>
      </div>
    )
  }

  if (tool === 'bridge') {
    return (
      <div className="product-panel">
        <div className="product-panel-title"><div><Icon size={20} /><span>{tr(entry.label)}</span></div><b>{tr(statusText)}</b></div>
        <div className="bridge-route"><div><span>FROM</span><strong>External network</strong><small>Official route not published</small></div><ArrowRight size={20} /><div><span>TO</span><strong>{network.name}</strong><small>Chain ID {network.chainId}</small></div></div>
        <div className="product-empty compact"><Layers3 size={30} /><h3>No official bridge route is live.</h3><p>The portal will expose only supported routes with verified contracts.</p></div>
      </div>
    )
  }

  if (tool === 'p2p') {
    return (
      <div className="product-panel">
        <div className="product-panel-title">
          <div><Network size={20} /><span>{tr(entry.label)}</span></div>
          <b>{tr(statusText)}</b>
        </div>

        <div className="product-empty">
          <Network size={34} />
          <h3>P2P is not public on {network.name} yet.</h3>
          <p>
            The peer-to-peer application will appear here only after this network's
            public service and release checks are complete.
          </p>
          <button onClick={onConnect}>
            {walletState?.account ? 'Wallet connected' : 'Connect wallet'}
          </button>
        </div>
      </div>
    )
  }

  if (tool === 'staking') {
    return (
      <div className="product-panel product-staking">
        <div className="product-panel-title">
          <div><Coins size={20} /><span>STAKING</span></div>
          <b>{tr(statusText)}</b>
        </div>

        <div className="staking-product-intro">
          <span>NON-CUSTODIAL STAKING</span>
          <h3>Stake supported assets when available.</h3>
          <p>
            Staking will activate only after the official contracts,
            reward parameters and public release checks are completed.
          </p>
        </div>

        <div className="staking-product-grid">
          <div>
            <span>ASSET</span>
            <strong>{network.tokens[0].symbol}</strong>
            <small>SICRETY native asset</small>
          </div>

          <div>
            <span>NETWORK</span>
            <strong>{network.name}</strong>
            <small>Chain ID {network.chainId}</small>
          </div>

          <div>
            <span>STATUS</span>
            <strong>{statusText === 'LIVE' ? 'Live' : statusText === 'COMING LATER' ? 'Coming later' : 'Pre-launch'}</strong>
            <small>Contracts not published yet</small>
          </div>
        </div>

        <button className="product-action" onClick={onConnect}>
          {walletState?.account ? 'Wallet connected' : 'Connect wallet'}
        </button>

        <p className="product-disclaimer">
          No staking contract or reward program is presented as live before its official release.
        </p>
      </div>
    )
  }


  return (
    <div className="product-panel">
      <div className="product-panel-title"><div><Icon size={20} /><span>{tr(entry.label)}</span></div><b>{tr(statusText)}</b></div>
      <div className="product-empty"><h3>Module not available yet.</h3><p>This SICRETY Platform module will activate only after its public release gate is complete.</p></div>
    </div>
  )
}

export default function Platform({ walletState, walletProvider, onConnect, onAddNetwork, toast }) {const {t:tr}=useLocale();
  const { tool } = useParams()
  const activeTool = Object.hasOwn(tools, tool) ? tool : null
  const navigate = useNavigate()

  const {
    platformNetwork,
    setPlatformNetwork,
    network: platformConfig,
  } = usePlatformNetwork()

  const selectedNetwork = NETWORKS[platformNetwork]

  const visibleTools = (platformNetwork === 'testnet' ? testnetToolOrder : toolOrder).filter((key) => {
    if (key === 'bridge' && platformNetwork === 'testnet') return false
    if (platformNetwork === 'testnet' && (key === 'staking' || key === 'p2p')) return false
    return true
  })

  const networkName = platformConfig.name
  const networkChainId = platformConfig.chainId

  useEffect(() => {
    if (tool === 'draw') { navigate('/draw', { replace: true }); return }
    const faucetUnavailable = false
    const bridgeUnavailable = tool === 'bridge' && platformNetwork === 'testnet'
    const deferredOnTestnet = platformNetwork === 'testnet' && (tool === 'staking' || tool === 'p2p')
    if (faucetUnavailable || bridgeUnavailable || deferredOnTestnet) navigate('/platform/swap', { replace: true })
  }, [tool, platformConfig.showFaucet, platformNetwork, navigate])

  function selectPlatformNetwork(key) {
    setPlatformNetwork(key)

    const faucetUnavailable = false
    const bridgeUnavailable = key === 'testnet' && activeTool === 'bridge'
    const deferredOnTestnet = key === 'testnet' && (activeTool === 'staking' || activeTool === 'p2p')
    if (faucetUnavailable || bridgeUnavailable || deferredOnTestnet) navigate('/platform/swap')
  }

  if ((activeTool === 'bridge' && platformNetwork === 'testnet') || (platformNetwork === 'testnet' && (activeTool === 'staking' || activeTool === 'p2p'))) return null

  if (activeTool) {
    const entry = tools[activeTool]
    return (
      <main className="platform-product-page sicrety-product-page">
        <section className="platform-product-shell shell">
          <section className={`platform-workspace${platformNetwork === 'testnet' ? ' platform-workspace-testnet' : ''}`}>
            <header className="sicrety-module-heading">
              <div className="sicrety-module-heading-copy">
                <span>{tr(entry.label)}</span>
                <h1>{tr(entry.title)}</h1>
                <p>{tr(entry.intro)}</p>
              </div>
              <span className="sicrety-module-network">{platformNetwork === 'testnet' ? 'Testnet' : 'Mainnet'} · Pre-launch</span>
            </header>
            <div className={`platform-product-grid${platformNetwork === 'testnet' ? ' platform-product-grid-testnet' : ''}`}><ToolPanel tool={activeTool} walletState={walletState} walletProvider={walletProvider} onConnect={onConnect} onSwitchNetwork={onAddNetwork} networkKey={platformNetwork} toast={toast} />{platformNetwork !== 'testnet' && <aside className="product-context"><span>SICRETY PLATFORM</span><h3>Product interface first. Services only when verified.</h3><p>These screens are the official application surface, but they stay explicit about availability. No module or contract is presented as live before its release gate is complete.</p><div><ShieldCheck size={17} /><span><b>No seed phrase</b><small>Wallet connection uses the public account only.</small></span></div><div><Network size={17} /><span><b>{tr(networkName)}</b><small>Chain ID {networkChainId} · {tr(platformConfig.status)}</small></span></div><button
      className="button primary"
      disabled={!selectedNetwork?.walletEnabled}
      onClick={() => selectedNetwork?.walletEnabled && onAddNetwork?.(selectedNetwork)}
    >
      {selectedNetwork?.walletEnabled ? `Add / switch ${selectedNetwork.shortName}` : `${selectedNetwork.shortName} coming later`}
    </button></aside>}</div>
          </section>
        </section>
        <nav className="sicrety-extra-tools" aria-label="Additional applications">{visibleTools.filter(key => ['draw', 'draw-liquidity', 'bridge', 'staking', 'p2p'].includes(key)).map(key => <Link key={key} to={key === 'draw' ? '/draw' : `/platform/${key}`} aria-current={activeTool === key ? 'page' : undefined}>{tr(tools[key].title)}</Link>)}</nav>
      </main>
    )
  }

  return (
    <main className="sicrety-platform-overview">
      <SicySaleBanner/>
      <section className="platform-v2-hero">
        <div className="shell platform-v2-hero-grid">
          <div className="platform-v2-copy">
            <span className="hero-eyebrow"><i /> SICRETY PLATFORM · OFFICIAL APPLICATION LAYER</span>

            <h1>
              Everything SICRETY.
              <em> One workspace.</em>
            </h1>

            <p>
              {platformNetwork === 'testnet'
                ? 'Explore Swap, liquidity, token creation and network tools in the pre-launch Testnet workspace.'
                : 'Access SICRETY application modules from one official workspace, with every service showing its real network availability.'}
            </p>

            <div className="hero-ctas">
              <button className="button primary" onClick={onConnect}>
                <Wallet size={16} />
                {walletState?.account ? 'Manage wallet' : 'Connect wallet'}
              </button>

              <button
                className="button secondary"
                disabled={!selectedNetwork?.walletEnabled}
                onClick={() => selectedNetwork?.walletEnabled && onAddNetwork?.(selectedNetwork)}
              >
                {selectedNetwork?.walletEnabled
                  ? `Add / switch ${selectedNetwork.shortName}`
                  : `${selectedNetwork.shortName} coming later`}
              </button>
            </div>

            <div className="platform-overview-network">
              <div>
                <span>APPLICATION NETWORK</span>
                <strong>{tr(networkName)}</strong>
                <small>Chain ID {networkChainId}</small>
              </div>

              <PlatformNetworkSwitch
                value={platformNetwork}
                onChange={selectPlatformNetwork}
              />
            </div>

            <div className="platform-principles">
              <span><ShieldCheck size={15} /> Non-custodial</span>
              <span className="platform-principle-live"><i /> {tr(platformConfig.status)}</span>
            </div>
          </div>

          <div className="platform-v2-window">
            <div className="platform-v2-window-head"><div><img src="/sicrety-mark.webp" alt="" /><span><b>SICRETY PLATFORM</b><small>{networkName.toUpperCase()} WORKSPACE · CHAIN ID {networkChainId}</small></span></div><b>{tr(platformConfig.status)}</b></div>
            <div className="platform-v2-wallet"><div><span>CONNECTED WALLET</span><strong>{walletState?.account ? `${walletState.account.slice(0, 8)}…${walletState.account.slice(-6)}` : 'Not connected'}</strong></div><button onClick={onConnect}>{walletState?.account ? 'Manage' : 'Connect'}</button></div>
            <div className="platform-v2-module-list">{visibleTools.map((key, index) => { const Icon = tools[key].icon; return <Link to={key === 'draw' ? '/draw' : `/platform/${key}`} key={key}><span>0{index + 1}</span><Icon size={18} /><div><b>{tr(tools[key].title)}</b><small>{tr(tools[key].intro)}</small></div><em>{tr(key === 'fx' ? 'EXPERIMENTAL' : platformModuleStatus(platformNetwork, key))}</em><ArrowUpRight size={15} /></Link> })}</div>
          </div>
        </div>
      </section>

      <section className="sp-draw-feature shell" aria-label="SICRETY Draw game preview">
        <div><span className="section-kicker">SICRETY DRAW</span><h2>25 Characters. One Game.</h2><p>Discover a character-based draw game concept with planned EROS Native VRF. No wagering or financial transactions are available.</p><div className="sp-draw-links"><Link to="/draw">Explore Game <ArrowRight size={16}/></Link><Link to="/platform/draw-liquidity">Draw Liquidity <ArrowRight size={16}/></Link></div></div>
        <div className="sp-draw-art">{['01','04','10','20'].map(number => <img key={number} src={`/sicrety-draw/characters/${number}.webp`} alt={`Character ${number}`} loading="lazy"/>)}</div>
      </section>
      <section className="platform-v2-product">
        <div className="shell platform-v2-product-head"><div><span className="section-kicker">PRODUCT SURFACE</span><h2>One product surface. Every module in one place.</h2></div><p>The Platform is a first-class part of SICRETY, while the official portal remains the source of truth for network status, releases and documentation.</p></div>
        <div className="shell platform-v2-grid">
          {visibleTools.map((key, index) => { const Icon = tools[key].icon; return <Link to={key === 'draw' ? '/draw' : `/platform/${key}`} key={key}><span>0{index + 1}</span><div><Icon size={21} /><em>{tr(platformModuleStatus(platformNetwork,key))}</em></div><h3>{tr(tools[key].title)}</h3><p>{tr(tools[key].intro)}</p><b>Open module <ArrowRight size={14} /></b></Link> })}
        </div>
      </section>

      <section className="platform-v2-stack">
        <div className="shell platform-v2-stack-grid">
          <div><span className="section-kicker">THE SICRETY STACK</span><h2>Applications above. Protocol below.</h2><p>SICRETY Platform uses the same wallet, RPC, EVM, EROS and P2P interfaces. Public network configuration is pending.</p><Link className="inline-link light-link" to="/eros">Understand EROS <ArrowRight size={14} /></Link></div>
          <div className="platform-v2-stack-rail"><div><small>05</small><span>APPLICATIONS</span><strong>{platformNetwork === 'testnet' ? 'Draw · Draw Liquidity · Swap · Liquidity · Factory · Native VRF · Launchpool' : 'Draw · Draw Liquidity · Swap · Liquidity · Staking · Bridge · P2P · Launchpool · Factory'}</strong></div><i /><div><small>04</small><span>WALLET & RPC</span><strong>EVM wallet · WalletConnect · JSON-RPC</strong></div><i /><div><small>03</small><span>EXECUTION</span><strong>EVM · transactions · smart contracts</strong></div><i /><div className="accent"><small>02</small><span>CONSENSUS</span><strong>EROS · eligibility · producer</strong></div><i /><div><small>01</small><span>NETWORK</span><strong>P2P · nodes · mining</strong></div></div>
        </div>
      </section>

      <section className="platform-v2-actions">
        <div className="shell">
          <Link to="/developers"><Rocket size={21} /><span><small>BUILD</small><b>Integrate with SICRETY</b><em>EVM, JSON-RPC and network parameters.</em></span><ArrowRight size={17} /></Link>
          <Link to="/status"><ShieldCheck size={21} /><span><small>VERIFY</small><b>Know what is live</b><em>Every service keeps an explicit readiness state.</em></span><ArrowRight size={17} /></Link>
          <button onClick={onConnect}><Wallet size={21} /><span><small>CONNECT</small><b>Wallet-first access</b><em>Injected wallets and WalletConnect.</em></span><ArrowRight size={17} /></button>
        </div>
      </section>
    </main>
  )
}
