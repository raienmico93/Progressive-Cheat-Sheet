import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/Progressive-Cheat-Sheet/',
  build: {
    cssMinify: false,
  },
})
