import {useLocale} from './i18n/LocaleProvider'
import SicretyNetworkInfo from './pages/SicretyNetworkInfo'
import SicretyPinkShell from './components/SicretyPinkShell'
import { canonicalFor, metaFor } from './config/route-meta'
import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
import SicretyWalletPreview from './components/SicretyWalletPreview'
import SearchPalette from './components/SearchPalette'
import BackToTop from './components/BackToTop'
const SicyGenesisSale = lazy(() => import('./pages/SicyGenesisSale'))
const SicretyDraw = lazy(() => import('./pages/SicretyDraw'))
const ClubLogin = lazy(() => import('./pages/ClubLogin'))
const ClubExperience = lazy(() => import('./pages/ClubExperience'))
const SicretyClub = lazy(() => import('./pages/SicretyClub'))
const Community = lazy(() => import('./pages/Community'))
const Home = lazy(() => import('./pages/Home'))
const Platform = lazy(() => import('./pages/Platform'))
const About = lazy(() => import('./pages/About'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const TermsConditions = lazy(() => import('./pages/TermsConditions'))
const RiskDisclosure = lazy(() => import('./pages/RiskDisclosure'))
const NotFound = lazy(() => import('./pages/NotFound'))

function updateMeta(pathname) {
  const [title, description] = metaFor(pathname)
  document.title = title
  const canonical = canonicalFor(pathname)
  const set = (selector, attr, value) => { const element = document.querySelector(selector); if (element) element.setAttribute(attr, value) }
  set('meta[name="description"]', 'content', description)
  set('meta[property="og:title"]', 'content', title)
  set('meta[property="og:description"]', 'content', description)
  set('meta[property="og:url"]', 'content', canonical)
  set('meta[name="twitter:title"]', 'content', title)
  set('meta[name="twitter:description"]', 'content', description)
  set('link[rel="canonical"]', 'href', canonical)
}

function Page({ children }) {
  return <motion.div id="main-content" tabIndex={-1} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
}

function PageLoader() {
  const {t}=useLocale()
  return <div className="page-loader"><img src="/sicrety-mark.webp" alt="" /><span>{t("Loading SICRETY…")}</span></div>
}

export default function App() {
  const location = useLocation()
  const [walletModalOpen, setWalletModalOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const walletState = { account: null, chainId: null, chainIdHex: null }
  const provider = null
  function toast(message) { setToastMessage(message); clearTimeout(toast._t); toast._t = setTimeout(() => setToastMessage(''), 3000) }
  const openWallet = () => setWalletModalOpen(true)
  const switchNetwork = () => toast('Network configuration pending.')

  useEffect(() => {
    updateMeta(location.pathname)
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (typeof window.gtag !== 'function') return
    window.gtag('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: `${location.pathname}${location.search}`,
    })
  }, [location.pathname, location.search])

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setWalletModalOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const lock = walletModalOpen || searchOpen
    if (!lock) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [walletModalOpen, searchOpen])

  const embeddedApp = location.pathname.startsWith('/embed/')

  return (
    <div className={`app-shell${embeddedApp ? ' sicrety-embed-shell' : ''}`}>
      <SicretyPinkShell onWallet={openWallet} onSearch={()=>setSearchOpen(true)}>
      <Suspense fallback={<PageLoader />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Home walletState={walletState} walletProvider={provider} onConnect={openWallet} onAddNetwork={switchNetwork} toast={toast} /></Page>} />
            <Route path="/testnet" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/mainnet" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/eros" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/mining" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/nodes" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/developers" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/docs" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/genesis-sale" element={<Page><SicyGenesisSale /></Page>} />
            <Route path="/draw" element={<Page><SicretyDraw /></Page>} />
            <Route path="/club" element={<Page><SicretyClub /></Page>} />
            <Route path="/club/login" element={<Page><ClubLogin walletState={walletState} onConnect={openWallet} /></Page>} />
            <Route path="/club/member" element={<Page><ClubExperience role="member" /></Page>} />
            <Route path="/club/creator" element={<Page><ClubExperience role="creator" /></Page>} />
            <Route path="/club/business" element={<Page><ClubExperience role="business" /></Page>} />
            <Route path="/community" element={<Page><Community /></Page>} />
            <Route path="/platform" element={<Page><Platform walletState={walletState} walletProvider={provider} onConnect={openWallet} onAddNetwork={switchNetwork} toast={toast} /></Page>} />
            <Route path="/vrf" element={<Navigate to="/platform/vrf" replace />} />
            <Route path="/platform/:tool" element={<Page><Platform walletState={walletState} walletProvider={provider} onConnect={openWallet} onAddNetwork={switchNetwork} toast={toast} /></Page>} />
            <Route path="/embed/swap" element={<Navigate to="/platform/swap" replace />} />
            <Route path="/native-asset" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/security" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/releases" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/about" element={<Page><About /></Page>} />
            <Route path="/whitepaper" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/status" element={<Page><SicretyNetworkInfo /></Page>} />
            <Route path="/privacy-policy" element={<Page><PrivacyPolicy /></Page>} />
            <Route path="/terms-and-conditions" element={<Page><TermsConditions /></Page>} />
            <Route path="/risk-disclosure" element={<Page><RiskDisclosure /></Page>} />
            <Route path="/embed/liquidity" element={<Navigate to="/platform/liquidity" replace />} />
            <Route path="/embed/factory" element={<Navigate to="/platform/factory" replace />} />
            <Route path="/embed/faucet" element={<Navigate to="/platform/faucet" replace />} />
            <Route path="/embed/launchpool" element={<Navigate to="/platform/launchpool" replace />} />
            <Route path="/embed/vrf" element={<Navigate to="/vrf" replace />} />
            <Route path="/embed/mining" element={<Navigate to="/mining" replace />} />
            <Route path="/launchpool/*" element={<Navigate to="/platform/launchpool" replace />} />
            <Route path="*" element={<Page><NotFound /></Page>} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      </SicretyPinkShell>
<SicretyWalletPreview open={walletModalOpen} onClose={() => setWalletModalOpen(false)} />
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      {toastMessage && <div className="toast" role="status" aria-live="polite">{toastMessage}</div>}
      <BackToTop />
    </div>
  )
}
