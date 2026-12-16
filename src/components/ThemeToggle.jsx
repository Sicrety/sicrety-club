import {useLocale} from '../i18n/LocaleProvider'
import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { applyTheme, nextTheme, normalizeTheme } from '../config/sicrety-theme.mjs'

export default function ThemeToggle() {
  const {t}=useLocale()
  const [theme, setTheme] = useState(() => normalizeTheme(document.documentElement.dataset.sicretyTheme))
  const dark = theme === 'dark'
  const label = t(dark ? 'Switch to light mode' : 'Switch to dark mode')
  function toggle() {
    let storage
    try { storage = window.localStorage } catch { /* storage may be blocked */ }
    setTheme(applyTheme(nextTheme(theme), document.documentElement, storage))
  }
  return <button type="button" className="sicrety-theme-toggle" aria-label={label} title={label} onClick={toggle}>{dark ? <Sun aria-hidden="true"/> : <Moon aria-hidden="true"/>}</button>
}
