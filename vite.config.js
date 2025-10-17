import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { visualizer } from 'rollup-plugin-visualizer'   // 👈 Importa el analizador

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    visualizer({
      filename: './dist/stats.html',  // 👈 Nombre y ubicación del reporte
      open: true,                     // 👈 Se abrirá automáticamente después del build
      gzipSize: true,
      brotliSize: true,
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vue-vendor': ['vue'],
        },
      },
    },
  },
})
