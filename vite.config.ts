import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' lets the build work from any sub-path (GitHub Pages, Netlify, Vercel).
export default defineConfig({
  base: './',
  plugins: [react()],
})
