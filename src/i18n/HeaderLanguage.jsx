import {useEffect,useRef,useState} from 'react'
import {useLocale} from './LocaleProvider'
import {LANGUAGES} from './locale.mjs'
import 'flag-icons/css/flag-icons.min.css'
import './regional.css'
const countries=['us','br','es','de','it','fr','ph','nl','jp','pl','ua','ro','th','kr','ru','cn','in','eg','tr','vn']
export function Flag({id}){return <span aria-hidden="true" className={'fi fi-'+countries[LANGUAGES.findIndex(([key])=>key===id)]}/>}
export default function HeaderLanguage(){
 const {locale,setLocale,t,catalogStatus}=useLocale(), [open,setOpen]=useState(false), root=useRef(null), trigger=useRef(null)
 useEffect(()=>{if(!open)return;const outside=e=>{if(!root.current?.contains(e.target))setOpen(false)};const escape=e=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus()}};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}},[open])
 const current=LANGUAGES.find(([id])=>id===locale)
 return <div ref={root} className="sicrety-header-language"><button ref={trigger} type="button" className="sicrety-flag-trigger" title={catalogStatus==='error'?`${current?.[1]} — ${t('Some page content remains in English.')}`:current?.[1]} aria-label={`${t('Language')}: ${current?.[1]}`} aria-busy={catalogStatus==='loading'} aria-expanded={open} onClick={()=>setOpen(v=>!v)}><Flag id={locale}/><span className="sicrety-flag-caret" aria-hidden="true">▾</span></button>{open&&<div className="sicrety-flag-grid" role="group" aria-label={t('Language')}>{LANGUAGES.map(([id,label])=><button type="button" key={id} title={label} aria-label={label} aria-pressed={locale===id} onClick={()=>{setLocale(id);setOpen(false);trigger.current?.focus()}}><Flag id={id}/></button>)}</div>}</div>
}
