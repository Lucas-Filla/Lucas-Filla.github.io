// Only the build uses this file. scripts/make-pages.mjs turns each page here into HTML
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'
import { chapters } from './data/chapters.ts'
import { highPoints } from './data/highPoints.ts'
import { links } from './data/links.ts'
import { projects } from './data/projects.ts'
import { posts } from './lib/posts.ts'
import { getSpread } from './spreads.tsx'

// Draws a page as text
function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  )
}

const list = [
  ...chapters.map((c) => ({ path: c.path, description: c.description, image: undefined })),
  ...projects.map((p) => ({
    path: `/projects/${p.slug}`,
    description: p.about,
    image: p.still ?? p.image,
  })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}`, description: p.summary, image: undefined })),
]

export const pages = list.map((page) => ({
  ...page,
  title: getSpread(page.path).title,
  html: render(page.path),
}))

export const missing = { title: getSpread('/404').title, html: render('/404') }

// Every file the site needs, so the build can check that none are missing
export const files = [
  links.resume,
  ...projects.flatMap((p) => (p.still ? [p.image, p.still] : [p.image])),
  ...highPoints.flatMap((point) => point.photos.map((photo) => photo.src)),
]
