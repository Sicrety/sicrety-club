import { LocaleProvider } from './i18n/LocaleProvider'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'
import './sicrety-theme.css'
import './premium-ui.css'

// Design-only preview: prevent navigation to inherited external services.
window.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null
  if (!link) return
  const url = new URL(link.href, window.location.href)
  if (url.origin !== window.location.origin && !['https://github.com/Sicrety', 'https://x.com/sicretychain', 'https://www.reddit.com/r/SicretyChain/', 'https://discord.gg/xPs6Dx5Tx', 'https://www.youtube.com/@sicretychain', 'https://www.tiktok.com/@sicretychain', 'https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955'].includes(url.href)) {
    event.preventDefault()
    event.stopImmediatePropagation()
  }
}, true)

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault()
  window.location.reload()
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <LocaleProvider><App /></LocaleProvider>
    </BrowserRouter>
  </StrictMode>
)
