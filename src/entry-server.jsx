import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export const render = () => renderToString(<App />)
export { studio, locations, mapsLink } from './data.js'
export { assetUrl } from './assetUrl.js'
