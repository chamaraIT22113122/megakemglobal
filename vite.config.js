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
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-gsap': ['gsap', 'lenis'],
          'vendor-icons': ['lucide-react'],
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
