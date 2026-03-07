import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      "@": path.resolve(import.meta.url, "./src")
    }
  },

  server: {
    host: true,
    port: 3000,
    open: true,
  }
})
