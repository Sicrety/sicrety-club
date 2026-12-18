import clubWordmarkLight from '../assets/sicrety-club-wordmark-light.webp'
import clubWordmarkDark from '../assets/sicrety-club-wordmark-dark.webp'
import {Link,useLocation} from 'react-router-dom'
import {useLocale} from '../i18n/LocaleProvider'
import ClubLanguagePicker from './ClubLanguagePicker'
import ThemeToggle from './ThemeToggle'
import clubMark from '../assets/sicrety-club-mark.webp'
import './club-standalone.css'
export default function ClubStandaloneShell({children}){
 const {locale,setLocale,t}=useLocale()
 const workspace=/^\/club\/(member|creator|business)\/?$/.test(useLocation().pathname)
 return <div className={"sicrety-pink club-standalone"+(workspace?" club-workspace":"")}>{!workspace&&<header className="club-standalone-header"><Link to="/" aria-label="SICRETY CLUB"><img className="club-official-wordmark club-wordmark-light" src={clubWordmarkLight} alt="SICRETY CLUB"/><img className="club-official-wordmark club-wordmark-dark" src={clubWordmarkDark} alt="SICRETY CLUB"/></Link><div className="club-standalone-controls"><ClubLanguagePicker/><ThemeToggle/></div></header>}<div className="pink-main club-standalone-main">{children}</div><footer className="club-standalone-footer"><span>SICRETY CLUB · 18+</span><span>{t('Pre-launch preview · Transactions disabled')}</span></footer></div>
}
