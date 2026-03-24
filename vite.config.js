import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const resolve = pathname => path.resolve(__dirname,pathname)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      "@": resolve( "./src"),
      "components": resolve( "./src/components"),
      "utils": resolve("./src/utils"),  
    }
  },

  server: {
    host: true,
    port: 3000,
    open: true,
    proxy: {
      "/api": {
        target: "http://codercba.com:1888",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "/airbnb/api"),
      },
    },
  },

  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
})