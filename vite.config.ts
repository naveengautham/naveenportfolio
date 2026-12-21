import { defineConfig, type Plugin } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import fs from 'node:fs'
import { portfolioData } from './src/data/portfolioData.ts'
import { buildRobotsTxt, buildSeoHead, buildSitemapXml } from './src/lib/seo.ts'

const publicDir = path.resolve(import.meta.dirname, 'public')

/** Every file in public/, as paths relative to public/ (for example "certificates/google-adk.pdf"). */
function listPublicFiles(dir = publicDir, prefix = ''): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name
    return entry.isDirectory()
      ? listPublicFiles(path.join(dir, entry.name), relative)
      : [relative]
  })
}

const publicFiles = listPublicFiles()
const ogImage = publicFiles.find((file) => /^og-image\.(png|jpe?g|webp)$/i.test(file))

/**
 * Builds the SEO <head> from src/data/portfolioData.ts (title, description, Open Graph,
 * structured data) and emits robots.txt and sitemap.xml. Nothing here is hand-copied,
 * so the tags always match the content file.
 */
function portfolioSeo(): Plugin {
  const { siteUrl } = portfolioData.seoMetadata
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      return html.replace(
        '<!--SEO_HEAD-->',
        buildSeoHead(portfolioData, { ogImagePath: ogImage ? `/${ogImage}` : undefined }),
      )
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobotsTxt(siteUrl) })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemapXml(siteUrl) })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioSeo()],
  define: {
    __PUBLIC_ASSETS__: JSON.stringify(publicFiles),
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'api/**/*.test.ts'],
    css: false,
  },
})
