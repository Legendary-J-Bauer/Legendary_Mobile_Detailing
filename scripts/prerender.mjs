import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const routes = ['/', '/services', '/about', '/service-area', '/gallery', '/quote']
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

try {
  const { default: App, pageMeta } = await server.ssrLoadModule('/src/App.tsx')
  const template = await readFile(path.resolve('dist/index.html'), 'utf8')

  for (const route of routes) {
    const meta = pageMeta[route]
    const canonical = `https://lmd.autos${route === '/' ? '/' : route}`
    const markup = renderToString(React.createElement(App, { path: route }))
    let html = template
      .replace('<title>Mobile Detailing in Beaufort, SC | Legendary</title>', `<title>${escapeAttribute(meta.title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*("\s*\/>)/, `$1${escapeAttribute(meta.description)}$2`)
      .replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/, `$1${escapeAttribute(meta.title)}$2`)
      .replace(/(<meta property="og:description" content=")[^"]*("\s*\/>)/, `$1${escapeAttribute(meta.description)}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*("\s*\/>)/, `$1${canonical}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*("\s*\/>)/, `$1${canonical}$2`)
      .replace(/(<meta name="twitter:title" content=")[^"]*("\s*\/>)/, `$1${escapeAttribute(meta.title)}$2`)
      .replace(/(<meta name="twitter:description" content=")[^"]*("\s*\/>)/, `$1${escapeAttribute(meta.description)}$2`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)

    if (meta.robots) html = html.replace('<meta name="robots" content="index,follow" />', `<meta name="robots" content="${meta.robots}" />`)
    if (route === '/services') {
      const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Mobile car detailing',
        description: meta.description,
        provider: { '@type': 'Organization', name: 'Legendary Mobile Detailing', url: 'https://lmd.autos/' },
        areaServed: [
          { '@type': 'City', name: 'Beaufort, South Carolina' },
          { '@type': 'City', name: 'Port Royal, South Carolina' },
          { '@type': 'Place', name: 'Lady’s Island, South Carolina' },
        ],
        serviceType: ['Interior detailing', 'Exterior detailing', 'Interior and exterior detail packages'],
      }
      html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(serviceSchema)}</script>\n  </head>`)
    }

    const output = route === '/' ? path.resolve('dist/index.html') : path.resolve(`dist${route}.html`)
    await mkdir(path.dirname(output), { recursive: true })
    await writeFile(output, html)
  }

  const notFound = renderToString(React.createElement(App, { path: '/not-found' }))
  const notFoundHtml = template
    .replace('<title>Mobile Detailing in Beaufort, SC | Legendary</title>', '<title>Page not found | Legendary Mobile Detailing</title>')
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/>/, '')
    .replace('<meta name="robots" content="index,follow" />', '<meta name="robots" content="noindex,follow" />')
    .replace('<div id="root"></div>', `<div id="root">${notFound}</div>`)
  await writeFile(path.resolve('dist/404.html'), notFoundHtml)
} finally {
  await server.close()
}
