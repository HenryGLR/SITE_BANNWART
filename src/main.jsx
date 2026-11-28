import { createRoot, hydrateRoot } from 'react-dom/client'
import { SitePage } from './SitePage.jsx'
import './styles/site.css'

const root = document.getElementById('root')
const app = <SitePage page={root.dataset.page} />

if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
