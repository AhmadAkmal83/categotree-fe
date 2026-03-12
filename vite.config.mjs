import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import Vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import VueDevTools from 'vite-plugin-vue-devtools'
import Vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

export default defineConfig({
  plugins: [
    VueDevTools(),
    tailwindcss(),
    Vue({
      template: { transformAssetUrls },
    }),
    Vuetify({
      autoImport: true,
      styles: {
        configFile: 'src/styles/settings.scss',
      },
    }),
  ],
  define: { 'process.env': {} },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('src', import.meta.url)),
    },
    extensions: [
      '.js',
      '.json',
      '.jsx',
      '.mjs',
      '.vue',
    ],
  },
  optimizeDeps: {
    include: ['vue', 'vue-router', 'vuetify'],
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: {
      clientPort: 8888,
    },
    warmup: {
      clientFiles: [
        './index.html',
        './src/main.js',
        './src/App.vue',
        './src/router/**/*.js',
      ],
    },
  },
})
