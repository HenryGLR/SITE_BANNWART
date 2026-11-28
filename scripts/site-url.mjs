import { loadEnv } from 'vite'

export function getSiteUrl(mode, root) {
  const env = loadEnv(mode, root)
  const vercelDomain = env.VITE_VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL
  const configuredUrl = env.VITE_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : '')
  if (!configuredUrl) return null

  const url = new URL(configuredUrl)
  if (url.protocol !== 'https:' || url.search || url.hash || url.username || url.password || url.pathname.includes('//')) {
    throw new Error('VITE_SITE_URL deve ser uma URL HTTPS pública, sem parâmetros, fragmento ou credenciais.')
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}
