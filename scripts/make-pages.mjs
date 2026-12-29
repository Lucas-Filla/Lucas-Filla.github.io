// Runs at the end of "npm run build". Makes an HTML file for every page, plus a sitemap
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { files, missing, pages } from '../dist-ssr/prerender.js'

const site = 'https://lucasfilla.com'
const template = readFileSync('dist/index.html', 'utf8')

const lost = files.filter((file) => !existsSync(`dist${file}`))
if (lost.length > 0) {
  console.error(`Missing from the public folder: ${lost.join(', ')}`)
  process.exit(1)
}

function escape(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function fill(head, html) {
  return template
    .replace(/<title>.*<\/title>/, () => head.join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
}

// GitHub Pages serves /about from about/index.html, at the address /about/
function getUrl(path) {
  return path === '/' ? `${site}/` : `${site}${path}/`
}

for (const { path, title, description, image, html } of pages) {
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${getUrl(path)}" />`,
    // These show when link is shared
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${getUrl(path)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${site}${image ?? '/images/lucas.jpg'}" />`,
  ]
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}/index.html`, fill(head, html))
}

// Shown for links that don't exist. noindex keeps it out of search results
const missingHead = [
  `<title>${escape(missing.title)}</title>`,
  '<meta name="robots" content="noindex" />',
]
writeFileSync('dist/404.html', fill(missingHead, missing.html))

const urls = pages.map((page) => `  <url><loc>${getUrl(page.path)}</loc></url>`)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)

rmSync('dist-ssr', { recursive: true })
console.log(`Made ${pages.length} pages, a 404 page and a sitemap`)
