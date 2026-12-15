import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const cleanUrlPlugin = {
  name: 'clean-static-urls',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const pathname = req.url?.split('?')[0]
      if (pathname && !pathname.includes('.') && pathname !== '/') {
        req.url = `${pathname}.html${req.url?.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''}`
      }
      next()
    })
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const pathname = req.url?.split('?')[0]
      if (pathname && !pathname.includes('.') && pathname !== '/') {
        req.url = `${pathname}.html${req.url?.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''}`
      }
      next()
    })
  },
}

export default defineConfig({
  plugins: [tailwindcss(), cleanUrlPlugin],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        layanan: 'layanan.html',
        portofolio: 'portofolio.html',
        tentang: 'tentang.html',
        kontak: 'kontak.html',
        privacy: 'privacy.html',
        notFound: '404.html',
      },
    },
  },
})
