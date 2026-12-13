import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { pageHref, resolvePage } from './data/routes'

// Preserve bookmarks from the previous hash router, including individual news stories.
if (location.hash.startsWith('#/')) {
  const route = resolvePage(location.hash.slice(1))
  location.replace(pageHref(route) + location.search)
} else {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}
