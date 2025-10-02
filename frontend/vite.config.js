import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    target: 'es2018', // modern baseline
    sourcemap: false, // disable source maps in prod for smaller build
    cssCodeSplit: true,
    minify: 'terser', // use terser instead of esbuild
    terserOptions: {
      compress: {
        drop_console: true, // strip console.*
        drop_debugger: true, // strip debugger
        passes: 2, // run multiple compress passes
      },
      format: {
        comments: false, // remove comments
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vue: ['vue'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true, // auto open browser
  },
})
