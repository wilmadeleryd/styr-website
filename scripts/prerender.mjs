// Förrenderar varje sida till färdig HTML efter `vite build`, så att Google och
// AI-crawlers kan läsa all text utan att köra JavaScript. Körs av `npm run build`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssr = path.join(root, 'dist-ssr')

const { render, routes } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const EMPTY_ROOT = '<div id="root"></div>'
if (!template.includes(EMPTY_ROOT)) throw new Error('Hittar inte <div id="root"></div> i dist/index.html')

// React 19 skriver ut head-taggarna först i strängen. De flyttas till <head>.
const HEAD_TAG = /<title>.*?<\/title>|<meta [^>]*>|<link [^>]*>/gs

const pages = [...routes.map(url => [url, url === '/' ? 'index.html' : `${url.slice(1)}.html`]), ['/404', '404.html']]
for (const [url, file] of pages) {
  const html = render(url)
  const head = html.match(HEAD_TAG) ?? []
  if (!head.some(tag => tag.startsWith('<title>'))) throw new Error(`${url} saknar <title>`)
  const page = template
    .replace('</head>', () => `  ${head.join('\n    ')}\n  </head>`)
    .replace(EMPTY_ROOT, () => `<div id="root">${html.replace(HEAD_TAG, '')}</div>`)
  const target = path.join(dist, file)
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, page)
  console.log(`förrenderad  ${url}`)
}
await rm(ssr, { recursive: true, force: true })
