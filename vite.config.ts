import { runnerImport, type Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

type Guide = typeof import('./src/guide')

/** Écrit `llms.txt` et `catalog.json`, les fichiers pour les IA, à partir du catalogue. */
function aiFiles(): Plugin {
  const files: Record<string, { type: string; content: (guide: Guide) => string }> = {
    'llms.txt': { type: 'text/plain', content: (guide) => guide.llmsTxt() },
    'catalog.json': { type: 'application/json', content: (guide) => JSON.stringify(guide.catalogData(), null, 2) },
  }
  return {
    name: 'ai-files',
    async generateBundle() {
      const { module } = await runnerImport<Guide>('/src/guide.ts', { configFile: false, logLevel: 'error' })
      for (const [fileName, { content }] of Object.entries(files)) this.emitFile({ type: 'asset', fileName, source: content(module) })
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const file = files[request.originalUrl?.split('?')[0].slice(1) ?? '']
        if (!file) return next()
        try {
          const guide = (await server.ssrLoadModule('/src/guide.ts')) as Guide
          response.setHeader('Content-Type', `${file.type}; charset=utf-8`)
          response.end(file.content(guide))
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

export default defineConfig({
  // Chemins relatifs : le site fonctionne à la racine comme dans un sous-dossier (GitHub Pages).
  base: './',
  plugins: [aiFiles()],
  test: { include: ['test/**/*.test.ts'] },
})
