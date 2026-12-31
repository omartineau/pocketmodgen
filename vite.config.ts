import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Chemins relatifs : le site fonctionne à la racine comme dans un sous-dossier (GitHub Pages).
  base: './',
  test: { include: ['test/**/*.test.ts'] },
})
