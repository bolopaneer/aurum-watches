import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is only needed for GitHub Pages (served at /aurum-watches/)
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/aurum-watches/' : '/',
  plugins: [react()],
  server: { port: 5174, strictPort: true }
}))
