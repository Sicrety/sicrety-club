import OfficialChannels from './OfficialChannels'
import {useLocale} from '../i18n/LocaleProvider'
import { Link } from 'react-router-dom'
import './sicrety-footer.css'

const groups = [
  ['Network', [['Testnet','/testnet'], ['Mainnet','/mainnet'], ['SICY','/native-asset'], ['Genesis Sale','/genesis-sale'], ['Network status','/status'], ['Nodes','/nodes']]],
  ['Technology', [['EROS Consensus','/eros'], ['Mining','/mining'], ['Native VRF','/platform/vrf'], ['Security','/security'], ['Whitepaper','/whitepaper']]],
  ['Build', [['Developers','/developers'], ['Documentation','/docs'], ['Releases','/releases'], ['Faucet','/platform/faucet']]],
  ['Platform', [['SICRETY Draw','/draw'], ['SICRETY Draw Liquidity','/platform/draw-liquidity'], ['Swap','/platform/swap'], ['Liquidity','/platform/liquidity'], ['Token Factory','/platform/factory'], ['Launchpool','/platform/launchpool'], ['Global Markets','/platform/global-markets'], ['FX','/platform/fx']]],
  ['Project', [['Community','/community'], ['About','/about'], ['Privacy Policy','/privacy-policy'], ['Terms & Conditions','/terms-and-conditions'], ['Risk Disclosure','/risk-disclosure'], ['SICRETY Club (18+)','/club'], ['GitHub','https://github.com/Sicrety']]],
]

export default function SicretyFooter() {
  const {t}=useLocale()
  return <footer className="sicrety-global-footer" aria-label="SICRETY site footer">
    <div className="sgf-grid">
      <div className="sgf-brand">
        <Link to="/" aria-label="SICRETY home"><img src="/sicrety-logo.webp" alt="SICRETY" width="156" loading="lazy"/></Link>
        <p>{t('A permissionless Layer 1 network powered by EROS Consensus.')}</p>
        <strong>{t('Privacy is Freedom.')}</strong>
        <p>{t('One wallet. One fair chance.')}</p>
        <OfficialChannels/>
      </div>
      {groups.map(([title,links])=><nav key={title} aria-label={title+' footer links'} className="sgf-column"><h2>{t(title)}</h2>{links.map(([label,to])=>to.startsWith('https://')?<a key={to} href={to} target="_blank" rel="noopener noreferrer">{t(label)} ↗</a>:<Link key={to} to={to}>{t(label)}</Link>)}</nav>)}
    </div>
    <div className="sgf-bottom">
      <span>© {new Date().getFullYear()} SICRETY</span>
      <nav aria-label={t("Legal information")}><Link to="/privacy-policy">{t('Privacy Policy')}</Link><Link to="/terms-and-conditions">{t('Terms & Conditions')}</Link><Link to="/risk-disclosure">{t('Risk Disclosure')}</Link></nav>
      <span>{t('Official pre-launch preview')}</span>
    </div>
  </footer>
}
