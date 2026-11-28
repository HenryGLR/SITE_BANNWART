import { renderToString } from 'react-dom/server'
import { SitePage } from './SitePage.jsx'

export const render = (page) => renderToString(<SitePage page={page} />)
export { founder, studio, locations, mapsLink, pages } from './data.js'
export { assetUrl } from './assetUrl.js'
