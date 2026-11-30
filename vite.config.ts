/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';
import fs from 'fs';

// Plugin to copy index.html to 404.html for GitHub Pages SPA support
const copy404Plugin = () => ({
  name: 'copy-404',
  closeBundle() {
    const distPath = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distPath, 'index.html');
    const notFoundPath = path.join(distPath, '404.html');
    
    if (fs.existsSync(indexPath)) {
      fs.copyFileSync(indexPath, notFoundPath);
      console.log('✅ Created 404.html for GitHub Pages SPA routing');
    }
  },
});

export default defineConfig({
  plugins: [
    react(),
    copy404Plugin(),
    VitePWA({
      // prompt: the app shows "Доступна нова версія · Оновити" instead of updating silently
      registerType: 'prompt',
      includeAssets: ['apple-touch-icon.png', 'favicon-32.png', 'favicon-64.png', 'logo.png'],
      manifest: {
        name: 'Futsal League',
        short_name: 'Futsal',
        description: 'Турнірна таблиця, статистика та рейтинг футзальної ліги',
        lang: 'uk',
        theme_color: '#0e100f',
        background_color: '#0e100f',
        display: 'standalone',
        start_url: '/futsal-league/',
        scope: '/futsal-league/',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: '/futsal-league/index.html',
        // Firestore traffic is handled by its own offline cache, never by the service worker
        navigateFallbackDenylist: [/^\/__/],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  base: '/futsal-league/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
});


