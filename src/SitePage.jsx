import App from './App.jsx'
import { FounderPage } from './FounderPage.jsx'

export function SitePage({ page }) {
  return page === 'founder' ? <FounderPage /> : <App />
}
