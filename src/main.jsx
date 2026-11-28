import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/site.css'

const root = document.getElementById('root')
const app = <App />

if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
