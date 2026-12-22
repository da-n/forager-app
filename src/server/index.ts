import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { app } from './app.ts'

// Localhost only: the server holds a child's data and the AI API key.
const hostname = '127.0.0.1'
const port = Number(process.env.PORT ?? 8787)

// In development Vite serves the client and proxies /api here.
if (process.env.NODE_ENV === 'production') {
  app.use('/*', serveStatic({ root: './dist' }))
}

serve({ fetch: app.fetch, hostname, port }, (info) => {
  console.log(`Forager server listening on http://${hostname}:${info.port}`)
})
