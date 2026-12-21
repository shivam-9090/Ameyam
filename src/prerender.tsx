import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { routes } from './routes'

const shell = readFileSync('dist/index.html', 'utf8')
function escape(value: string) {
  return value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}
for (const route of routes) {
  const output = route.path === '/404.html' ? '404.html' : route.path.slice(1) + 'index.html'
  const meta = [
    `<meta name="description" content="${escape(route.description)}">`,
    `<meta property="og:title" content="${escape(route.title)}">`,
    `<meta property="og:description" content="${escape(route.description)}">`,
    '<meta property="og:image" content="https://ameyam.netlify.app/assets/aditya.webp">',
    ...(['/thanks/', '/404.html'].includes(route.path) ? ['<meta name="robots" content="noindex">'] : []),
  ].join('\n')
  const markup = shell
    .replace('<title>Ameyam</title>', () => `<title>${escape(route.title)}</title>\n${meta}`)
    .replace('<body id="top">', () => `<body id="top" class="${route.path === '/' ? 'home' : 'inner'}">`)
    .replace('<div id="root"></div>', () => `<div id="root">${renderToString(<App path={route.path} />)}</div>`)
  const file = join('dist', output)
  mkdirSync(dirname(file), {recursive: true})
  writeFileSync(file, markup)
}
console.log(`Prerendered ${routes.length} React pages.`)
