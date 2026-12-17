import {useState,useEffect} from 'react';
import {Search,ChevronDown,Star,Briefcase,X} from 'lucide-react';
import './creator-navigation.css';
const KEY='sicrety.creator.navigation.v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}};
const aliases={'Wallet':'Professional Wallet','Subscriptions':'My Subscriptions','Privacy':'Privacy & Security','Settings':'Settings & Storage'};
export default function CreatorNavigation({groups,tab,go,icons,names,tr,collapsed,unread=0}){
 const [prefs,P]=useState(read),[query,Q]=useState('');
 const all=[...new Set(groups.flatMap(([,ts])=>ts))], favorites=Array.isArray(prefs.favorites)?prefs.favorites.filter(t=>all.includes(t)):[];
 const closed=Array.isArray(prefs.closed)?prefs.closed:groups.slice(1).map(([g])=>g);
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch{}},[prefs]);
 const label=t=>tr(aliases[t]||names[t]||t), needle=query.trim().toLocaleLowerCase();
 const match=t=>!needle||[label(t),t,names[t]].some(v=>String(v||'').toLocaleLowerCase().includes(needle));
 const toggle=t=>P(p=>({...p,favorites:favorites.includes(t)?favorites.filter(x=>x!==t):[...favorites,t]}));
 const item=t=>{const Icon=icons[t]||Briefcase;return <div className="cn-row" data-active={tab===t?'yes':'no'} key={t}><button type="button" className="cn-link" title={label(t)} aria-label={label(t)} aria-pressed={tab===t} onClick={()=>{go(t);Q('')}}><Icon size={19}/><span>{label(t)}</span>{t==='Notifications'&&unread>0&&<b className="cn-count">{unread}</b>}</button>{!collapsed&&<button type="button" className="cn-star" aria-label={tr(favorites.includes(t)?'Remove favorite':'Add favorite')+' · '+label(t)} title={tr(favorites.includes(t)?'Remove favorite':'Add favorite')} aria-pressed={favorites.includes(t)} onClick={()=>toggle(t)}><Star size={14} fill={favorites.includes(t)?'currentColor':'none'}/></button>}</div>};
 return <div className="cn-nav" data-compact={collapsed?'yes':'no'}>{!collapsed&&<div className="cn-search"><Search size={16}/><input value={query} onChange={e=>Q(e.target.value)} placeholder={tr('Search tools')} aria-label={tr('Search tools')}/>{query&&<button type="button" onClick={()=>Q('')} aria-label={tr('Clear search')}><X size={15}/></button>}</div>}{!collapsed&&!needle&&favorites.length>0&&<section className="cn-group"><div className="cn-favorite-title"><Star size={14}/><span>{tr('Favorites')}</span></div>{favorites.map(item)}</section>}{groups.map(([g,ts])=>{const visible=collapsed?ts:ts.filter(match),open=collapsed||!!needle||ts.includes(tab)||!closed.includes(g);if(!visible.length)return null;return <section className="cn-group" key={g}>{!collapsed&&<button type="button" className="cn-heading" aria-expanded={open} onClick={()=>P(p=>({...p,closed:closed.includes(g)?closed.filter(x=>x!==g):[...closed,g]}))}><span title={tr(g)}>{tr(g)}</span><ChevronDown size={14} className={open?'cn-open':''}/></button>}{open&&visible.map(item)}</section>})}{!collapsed&&needle&&!all.some(match)&&<p className="cn-empty">{tr('No tools found.')}</p>}</div>;
}
