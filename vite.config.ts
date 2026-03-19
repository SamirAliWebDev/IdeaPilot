import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'public',
    emptyOutDir: true
  },
  server: {
    proxy: {
      '/api/groq': {
        target: 'https://api.groq.com/openai/v1/chat/completions',
        changeOrigin: true,
        rewrite: (path: string) => path.replace(/^\/api\/groq/, ''),
      }
    }
  }
})
