import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base keeps the build working from a GitHub Pages project path.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
