import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true },
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const markup = renderToString(createElement(App))
  const outputPath = path.resolve('dist/index.html')
  const template = await readFile(outputPath, 'utf8')
  const root = '<div id="root"></div>'

  if (!template.includes(root)) {
    throw new Error('Could not find the React root in the production HTML template')
  }

  await writeFile(outputPath, template.replace(root, `<div id="root">${markup}</div>`))
} finally {
  await vite.close()
}
