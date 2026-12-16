import {useEffect,useRef,useState} from 'react'
import {Settings,Sun,Moon,ChevronDown} from 'lucide-react'
import {useLocale} from '../i18n/LocaleProvider'
import {LANGUAGES} from '../i18n/locale.mjs'
import {Flag} from '../i18n/HeaderLanguage'
import {applyTheme,normalizeTheme} from '../config/sicrety-theme.mjs'
export default function HeaderSettings({network,onNetwork}){
 const {locale,setLocale,t,catalogStatus}=useLocale()
 const [open,setOpen]=useState(false),[theme,setTheme]=useState(()=>normalizeTheme(document.documentElement.dataset.sicretyTheme))
 const root=useRef(null),trigger=useRef(null)
 useEffect(()=>{if(!open)return;const outside=e=>{if(!root.current?.contains(e.target))setOpen(false)};const escape=e=>{if(e.key==='Escape'&&!e.defaultPrevented){setOpen(false);trigger.current?.focus()}};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}},[open])
 function changeTheme(value){let storage;try{storage=window.localStorage}catch{}setTheme(applyTheme(value,document.documentElement,storage))}
 return <div className="premium-settings" ref={root}>
 <button type="button" ref={trigger} className="premium-settings-trigger" aria-label={t('Settings')} title={t('Settings')} aria-expanded={open} aria-controls="sicrety-header-settings" onClick={()=>setOpen(v=>!v)}><Settings aria-hidden="true"/></button>
 {open&&<section id="sicrety-header-settings" className="premium-settings-panel" aria-label={t('Settings')}>
 <h2>{t('Settings')}</h2>
 <div className="premium-setting-row"><label htmlFor="premium-language">{t('Language')}</label><div className="premium-setting-select"><Flag id={locale}/><select id="premium-language" value={locale} aria-busy={catalogStatus==='loading'} onChange={e=>setLocale(e.target.value)}>{LANGUAGES.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select><ChevronDown aria-hidden="true"/></div></div>
 <div className="premium-setting-row"><span>{t('Dark mode')}</span><div className="premium-theme-switch" role="group" aria-label={t('Dark mode')}><button type="button" aria-label={t('Switch to light mode')} title={t('Switch to light mode')} aria-pressed={theme==='light'} onClick={()=>changeTheme('light')}><Sun aria-hidden="true"/></button><button type="button" aria-label={t('Switch to dark mode')} title={t('Switch to dark mode')} aria-pressed={theme==='dark'} onClick={()=>changeTheme('dark')}><Moon aria-hidden="true"/></button></div></div>
 <div className="premium-setting-row"><label htmlFor="premium-network">{t('Application network')}</label><div className="premium-setting-select"><select id="premium-network" value={network} onChange={e=>onNetwork(e.target.value)}><option value="testnet">Testnet</option><option value="mainnet">Mainnet</option></select><ChevronDown aria-hidden="true"/></div></div>
 <p>{t('Pre-launch preview · Transactions disabled')}</p>
 </section>}
 </div>
}
