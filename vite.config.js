import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const rawBase = process.env.VITE_BASE_PATH || '/'
const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

function prefixPublicAssetsPlugin(base) {
  return {
    name: 'prefix-public-assets',
    enforce: 'pre',
    transform(code, id) {
      if (base === '/' || !id.includes('/src/') && !id.includes('\\src\\')) return null
      if (!code.includes('/assets/')) return null
      const replaced = code.replace(/(["'`])\/assets\//g, `$1${base}assets/`)
      return replaced === code ? null : { code: replaced, map: null }
    },
    transformIndexHtml(html) {
      if (base === '/') return html
      return html.replace(/(["'])\/assets\//g, `$1${base}assets/`)
    },
  }
}

export default defineConfig({
  base: normalizedBase,
  plugins: [prefixPublicAssetsPlugin(normalizedBase), react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'vendor-motion';
            if (id.includes('gsap') || id.includes('lenis')) return 'vendor-gsap';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('react')) {
              return 'vendor-react';
            }
          }
          if (id.includes('/src/data/') || id.includes('\\src\\data\\')) {
            return 'megakem-catalog-data';
          }
        },
      },
    },
  },
  server: {
    watch: {
      ignored: ['**/raw-video/**', '**/public/assets/**'],
    },
  },
})
