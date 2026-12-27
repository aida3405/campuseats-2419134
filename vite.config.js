import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    //Lab 10: Workbox write dist/sw.js and the manifest from this config
    VitePWA({
      registerType: 'prompt', //new ver waits for user's Reload
      manifest: {
        name: 'CampusEats: Mahallah Food Pre-order',
        short_name: 'CampusEats',
        description: 'Pre-order food from IIUM mahallah cafeterias.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#00685e',
        background_color: '#f7f8fa',
        icons: [
          { src: '/icons/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ],
        shortcuts: [
          { name: 'My orders', short_name: 'Orders', url: '/orders' },
          { name: 'Mild food', short_name: 'Mild food', url: '/vendor/2419134-MakanPagi?maxSpice=1'}
        ],
      },
      workbox: {
        //precache every built file, including the lazy pages ( Dashboard, Admin)
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/__\//],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'menu-images',
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
              cacheableResponse: { statuses: [0, 200] },
            }
          }
        ]
      }
    })
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})
