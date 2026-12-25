import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const SITE = 'https://alya-asfour.pages.dev'

function slugsOf(file, skipHidden) {
  const source = readFileSync(new URL(file, import.meta.url), 'utf8')
  return [...source.matchAll(/slug: '([^']+)'([^}]*)/g)].filter(([, , rest]) => !(skipHidden && /hidden: true|building: true/.test(rest))).map(([, slug]) => slug)
}

function sitemap() {
  return {
    name: 'sitemap',
    apply: 'build',
    generateBundle() {
      const paths = ['', 'work', 'articles', ...slugsOf('./src/data/projects.js', true).map((s) => `work/${s}`), ...slugsOf('./src/data/articles.js').map((s) => `articles/${s}`)]
      const urls = paths.map((p) => `  <url><loc>${SITE}/${p}</loc></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), sitemap()],
})
