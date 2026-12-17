import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Vite's default target needs iOS 16.4 / Chrome 111+, and older phones show a blank page.
  // Compile down so older iPhones and Android browsers can still run the app.
  build: { target: ['es2019', 'safari13', 'chrome80'], cssTarget: ['safari13', 'chrome80'] },
  plugins: [
    preact(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Hapag: Pinoy Meal Planner',
        short_name: 'Hapag',
        description: 'Plan your daily, weekly and monthly Filipino meals. Works offline.',
        theme_color: '#F4F4F5',
        background_color: '#F4F4F5',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest,woff2}'],
        navigateFallback: '/index.html'
      }
    })
  ]
});
