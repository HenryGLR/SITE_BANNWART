import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { getSiteUrl } from './scripts/site-url.mjs'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig(({ mode }) => {
  const siteUrl = getSiteUrl(mode, root)

  return {
    base: siteUrl?.pathname ?? '/',
    define: { __HAS_PUBLIC_SITE_URL__: JSON.stringify(Boolean(siteUrl)) },
    plugins: [react()],
  }
})
