import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function setCvFilename(server) {
  server.middlewares.use((req, res, next) => {
    if (req.url?.split('?')[0] === '/CV.pdf') {
      res.setHeader('Content-Disposition', 'inline; filename="Mario_Stojanovski_CV.pdf"')
    }
    next()
  })
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'cv-download-filename',
      configureServer: setCvFilename,
      configurePreviewServer: setCvFilename,
    },
  ],
})
