import { defineConfig, type Plugin } from 'vite'
import fs from 'node:fs'
import { extname } from 'node:path'
function offlinePreview(): Plugin {
  return {
    name: 'local-offline-preview',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0] ?? ''
        const isWorker = url === '/sw.js'
        if (
          !isWorker &&
          url !== '/offline-app.html' &&
          !/^\/assets\/[a-zA-Z0-9_.-]+\.(?:js|css|woff2)$/.test(url)
        )
          return next()
        const file = 'dist' + (url === '/offline-app.html' ? '/index.html' : url)
        if (!fs.existsSync(file)) {
          res.statusCode = 404
          res.end()
          return
        }
        const types: Record<string, string> = {
          '.html': 'text/html',
          '.js': 'application/javascript',
          '.css': 'text/css',
          '.woff2': 'font/woff2',
        }
        res.setHeader('Content-Type', types[extname(file)])
        res.setHeader('Cache-Control', 'no-cache')
        if (isWorker) res.write('self.devOffline=true;\n')
        fs.createReadStream(file).pipe(res)
      })
    },
  }
}
import react from '@vitejs/plugin-react'
export default defineConfig({
  envDir: false,
  plugins: [react(), offlinePreview()],
  server: {
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem,pdf}',
        '**/.git/**',
        '**/.work/**',
        '**/curriculum.seed.json',
        '**/CODEX_MASTER_PROMPT.md',
        '**/START_HERE.txt',
      ],
    },
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/content/')) {
            if (id.includes('modules/') || id.includes('cases/') || id.includes('/notes/')) return
            return 'catalog'
          }
          if (id.includes('node_modules/') && !id.includes('lucide-react')) return 'libraries'
        },
      },
    },
  },
})
