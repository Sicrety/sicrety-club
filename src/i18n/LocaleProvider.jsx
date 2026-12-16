import {createContext,useContext,useEffect,useState,useCallback,useMemo} from 'react'
import {readPreferences,persistPreferences,normalizeLocale,normalizeZone,translate,hasTranslation} from './locale.mjs'
import importers from 'virtual:sicrety-catalogs';
import {createCatalogLoader} from './catalog-loader.mjs';
const loadCatalog=createCatalogLoader(importers);
const Context=createContext(null)
function storage(){try{return window.localStorage}catch{return undefined}}
export function LocaleProvider({children}){
 const [prefs,setPrefs]=useState(()=>readPreferences(storage(),[...(navigator.languages || []),navigator.language],Intl.DateTimeFormat().resolvedOptions().timeZone))
 const [catalog,setCatalog]=useState({locale:'en',rows:null,status:'ready'});
 const [retry,setRetry]=useState(0);
 useEffect(()=>{document.documentElement.lang=prefs.locale;document.documentElement.dir=prefs.locale==='ar'?'rtl':'ltr';persistPreferences(storage(),prefs)},[prefs])
 useEffect(()=>{let active=true;const locale=prefs.locale;loadCatalog(locale).then(rows=>{if(active)setCatalog({locale,rows,status:'ready'})},()=>{if(active)setCatalog({locale,rows:null,status:'error'})});return()=>{active=false}},[prefs.locale,retry]);
 const setLocale=useCallback(locale=>{setPrefs(p=>({...p,locale:normalizeLocale(locale)}));setRetry(n=>n+1)},[])
 const setTimeZone=useCallback(zone=>{const timeZone=normalizeZone(zone);if(timeZone)setPrefs(p=>({...p,timeZone}))},[])
 const rows=catalog.locale===prefs.locale?catalog.rows:null;
 const catalogStatus=prefs.locale==='en'?'ready':catalog.locale===prefs.locale?catalog.status:'loading';
 const t=useCallback(key=>{if(typeof key!=='string'||prefs.locale==='en')return key;if(hasTranslation(prefs.locale,key))return translate(prefs.locale,key);return rows&&Object.hasOwn(rows,key)?rows[key]:key},[prefs.locale,rows]);
 const value=useMemo(()=>({...prefs,setLocale,setTimeZone,t,catalogStatus}),[prefs,setLocale,setTimeZone,t,catalogStatus]);
 return <Context.Provider value={value}>{children}</Context.Provider>
}
export function useLocale(){return useContext(Context)}
