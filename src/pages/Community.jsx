import { channels } from '../components/OfficialChannels'
import {useLocale} from '../i18n/LocaleProvider'
import {ArrowUpRight} from 'lucide-react'
import './community-sicrety.css'
export default function Community(){const {t}=useLocale();return <main className="preview-info sicrety-community"><span className="kicker">SICRETY · COMMUNITY</span><h1>{t('Community')}</h1><p>Official social channels</p><div className="sicrety-community-grid">{channels.map(({name,url,icon:Icon})=><a key={name} href={url} target="_blank" rel="noopener noreferrer" className="sicrety-community-card"><span className="sicrety-community-icon"><Icon/></span><h2>{name}</h2><span className="sicrety-community-url">{url.replace(/^https:\/\//,'')}</span><ArrowUpRight aria-hidden="true"/></a>)}</div></main>}
