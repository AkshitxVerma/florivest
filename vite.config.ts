import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import seo from './seo/plugin.ts'
import { getTicker } from './server/market.ts'
import { getNews } from './server/news.ts'
import { saveLead, validateLead } from './server/lead.ts'

// Serves /api/* during `npm run dev` with the same code the Vercel functions in /api use.
function devApi(): Plugin {
  return {
    name: 'florivest-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const send = (status: number, body: unknown) => {
          res.statusCode = status
          res.setHeader('content-type', 'application/json')
          res.end(JSON.stringify(body))
        }
        try {
          if (req.url?.startsWith('/api/ticker')) return send(200, await getTicker())
          if (req.url?.startsWith('/api/news')) return send(200, await getNews())
          if (req.url?.startsWith('/api/lead') && req.method === 'POST') {
            let raw = ''
            for await (const chunk of req) raw += chunk
            const v = validateLead(JSON.parse(raw || '{}'))
            if (!v.ok) return send(v.error === 'spam' ? 200 : 400, v.error === 'spam' ? { ok: true } : { error: v.error })
            await saveLead(v.lead)
            return send(200, { ok: true })
          }
        } catch (e) {
          return send(502, { error: String(e) })
        }
        next()
      })
    }
  }
}

export default defineConfig(({ mode, isSsrBuild }) => {
  // Make LEAD_WEBHOOK_URL / LEAD_WEBHOOK_SECRET from .env.local available to the dev API
  for (const [k, v] of Object.entries(loadEnv(mode, process.cwd(), 'LEAD_'))) process.env[k] ??= v
  return { plugins: [react(), devApi(), seo()], build: isSsrBuild ? { copyPublicDir: false } : {} }
})
