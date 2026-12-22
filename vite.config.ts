import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' makes the build work from any GitHub Pages sub-path (routing is hash-based).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
