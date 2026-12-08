import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // GitHub Pages project site: served under /threadline-erp-lite/
  base: '/threadline-erp-lite/',
  plugins: [vue()],
  server: {
    port: 5173,
    host: true
  }
})
