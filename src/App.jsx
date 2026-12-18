import {useLocale} from './i18n/LocaleProvider'
import {canonicalFor,metaFor} from './config/route-meta'
import {lazy,Suspense,useEffect,useState} from 'react'
import {motion} from 'framer-motion'
import {Route,Routes,useLocation,Link} from 'react-router-dom'
import ClubStandaloneShell from './components/ClubStandaloneShell'
import SicretyWalletPreview from './components/SicretyWalletPreview'
import clubMark from './assets/sicrety-club-mark.webp'
const ClubLogin=lazy(()=>import('./pages/ClubLogin'))
const ClubExperience=lazy(()=>import('./pages/ClubExperience'))
const SicretyClub=lazy(()=>import('./pages/SicretyClub'))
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

// Workspace routes must not inherit the animated page containing block.
function WorkspacePage({children}) {
  return <div id="main-content" className="club-viewport-page" tabIndex={-1}>{children}</div>
}

function Page({ children }) {
  return <motion.div id="main-content" tabIndex={-1} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
}

function PageLoader() {
  const {t}=useLocale()
  return <div className="page-loader"><img src={clubMark} alt="" /><span>{t("Loading SICRETY…")}</span></div>
}


export default function App(){
 const location=useLocation(), [walletModalOpen,setWalletModalOpen]=useState(false)
 const walletState={account:null,chainId:null,chainIdHex:null}
 useEffect(()=>{updateMeta(location.pathname);setWalletModalOpen(false);window.scrollTo(0,0);if(location.hash){try{const id=decodeURIComponent(location.hash.slice(1));requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView())}catch{}}},[location.pathname,location.hash])
 const login=<Page><ClubLogin walletState={walletState} onConnect={()=>setWalletModalOpen(true)}/></Page>
 return <div className="app-shell"><ClubStandaloneShell><Suspense fallback={<PageLoader/>}><Routes>
 <Route path="/" element={login}/><Route path="/club/login" element={login}/><Route path="/club" element={<Page><SicretyClub/></Page>}/>
 <Route path="/club/member" element={<WorkspacePage><ClubExperience role="member"/></WorkspacePage>}/><Route path="/club/creator" element={<WorkspacePage><ClubExperience role="creator"/></WorkspacePage>}/><Route path="/club/business" element={<WorkspacePage><ClubExperience role="business"/></WorkspacePage>}/>
 <Route path="*" element={<Page><main className="club-login"><h1>404</h1><Link to="/">Club Login</Link></main></Page>}/>
 </Routes></Suspense></ClubStandaloneShell><SicretyWalletPreview open={walletModalOpen} onClose={()=>setWalletModalOpen(false)}/></div>
}
