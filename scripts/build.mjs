import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import { getSiteUrl } from './site-url.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
}

const siteUrl = getSiteUrl('production', root)
const publishIndex = Boolean(siteUrl) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production')
const serverDir = await mkdtemp(resolve(root, '.prerender-'))

try {
  await build({ root, build: { outDir: dist } })
  await build({
    root,
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: serverDir,
      copyPublicDir: false,
      rollupOptions: { input: resolve(root, 'src/entry-server.jsx') },
    },
  })

  const { render, founder, studio, locations, mapsLink, assetUrl, pages } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')))
  const shareImage = assetUrl('/images/compartilhamento.jpg')
  const shareImageUrl = siteUrl ? new URL(shareImage, siteUrl).href : shareImage
  const founderUrl = siteUrl ? new URL(founder.path, siteUrl).href : undefined
  const founderEntity = {
    '@type': 'Person',
    name: founder.name,
    url: founderUrl,
    image: siteUrl ? new URL(assetUrl(founder.portrait), siteUrl).href : undefined,
  }
  const address = (location) => ({
    '@type': 'PostalAddress',
    streetAddress: location.address,
    addressLocality: studio.city,
    addressRegion: studio.state,
    addressCountry: 'BR',
  })
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: studio.name,
    description: studio.description,
    url: siteUrl?.href,
    image: siteUrl ? shareImageUrl : undefined,
    logo: siteUrl && studio.logo ? new URL(assetUrl(studio.logo), siteUrl).href : undefined,
    sameAs: studio.instagram ? [studio.instagram] : undefined,
    founder: founderEntity,
    location: locations.map((location) => ({
      '@type': 'ExerciseGym',
      name: `${studio.name} — ${location.name}`,
      address: address(location),
      hasMap: mapsLink(location),
    })),
  }

  async function writePage(page) {
    const canonical = siteUrl ? new URL(page.path, siteUrl).href : undefined
    const structuredData = page.id === 'founder'
      ? { '@context': 'https://schema.org', '@type': 'ProfilePage', url: canonical, mainEntity: founderEntity }
      : schema
    const metadata = [
      `<meta name="description" content="${escapeHtml(page.description)}">`,
      `<meta property="og:title" content="${escapeHtml(page.title)}">`,
      `<meta property="og:description" content="${escapeHtml(page.description)}">`,
      '<meta property="og:type" content="website">',
      '<meta property="og:locale" content="pt_BR">',
      `<meta property="og:site_name" content="${escapeHtml(studio.name)}">`,
      `<meta property="og:image" content="${escapeHtml(shareImageUrl)}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta property="og:image:alt" content="Sala de Pilates da Bannwart Studio com aparelhos em madeira">',
      '<meta name="twitter:card" content="summary_large_image">',
      ...(canonical ? [`<link rel="canonical" href="${escapeHtml(canonical)}">`, `<meta property="og:url" content="${escapeHtml(canonical)}">`] : []),
      ...(!publishIndex ? ['<meta name="robots" content="noindex, follow">'] : []),
      `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`,
    ].join('\n    ')

    const index = resolve(dist, page.path, 'index.html')
    const template = await readFile(index, 'utf8')
    await writeFile(index, template.replace('<!--site-metadata-->', () => metadata).replace('<!--site-content-->', () => render(page.id)))
  }

  const sitemapEntries = publishIndex
    ? pages.map((page) => `\n  <url><loc>${escapeHtml(new URL(page.path, siteUrl).href)}</loc></url>`).join('') + '\n'
    : ''
  await Promise.all([
    ...pages.map(writePage),
    writeFile(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${publishIndex ? `Sitemap: ${new URL('sitemap.xml', siteUrl).href}\n` : ''}`),
    writeFile(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapEntries}</urlset>\n`),
  ])
  if (!siteUrl) console.info('Build de revisão com noindex. Defina VITE_SITE_URL para gerar o canonical e o sitemap público.')
} finally {
  await rm(serverDir, { recursive: true, force: true })
}
