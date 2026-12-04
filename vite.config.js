import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site under /lkhagva-portfolio/; Vercel test
  // deployments serve it from the domain root.
  base: process.env.VERCEL ? '/' : '/lkhagva-portfolio/',
})
