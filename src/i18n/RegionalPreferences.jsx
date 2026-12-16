import {useLocale} from './LocaleProvider'
import {LANGUAGES,formatInstant} from './locale.mjs'
import './regional.css'
export default function RegionalPreferences(){
 const {locale,timeZone,setLocale,setTimeZone,t}=useLocale()
 const zones=[...new Set(['UTC',timeZone,...(Intl.supportedValuesOf?.('timeZone')||['America/Sao_Paulo','America/New_York','Europe/London','Asia/Tokyo'])])].sort()
 return <section className="sicrety-regional" aria-label={t('Regional preferences')}><h2>{t('Regional preferences')}</h2><div className="sicrety-regional-fields"><label>{t('Language')}<select value={locale} onChange={e=>setLocale(e.target.value)}>{LANGUAGES.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label><label>{t('Time zone')}<select value={timeZone} onChange={e=>setTimeZone(e.target.value)}>{zones.map(z=><option key={z} value={z}>{z}</option>)}</select></label></div><p>{t('Example time')}: {formatInstant('2026-12-15T18:00:00Z',{locale,timeZone})}</p><small>{t('Some page content remains in English.')}</small></section>
}
