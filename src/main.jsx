import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// Debug hook: open the site with `?sw=clear` to unregister existing service workers
// and force a reload so you see the current build (useful when an older SW is caching
// a previous version of the app). This runs only when the query parameter is present.
if (typeof navigator !== 'undefined' && typeof window !== 'undefined') {
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('sw') === 'clear') {
      navigator.serviceWorker.getRegistrations()
        .then(regs => Promise.all(regs.map(r => r.unregister())))
        .then(() => window.location.replace(window.location.pathname))
        .catch(() => window.location.replace(window.location.pathname))
    }
  } catch (e) {
    // ignore
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
