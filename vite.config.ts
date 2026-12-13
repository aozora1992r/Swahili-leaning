import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// Relative base so the build works on GitHub Pages (sub-path) or Vercel (root).
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon.svg'],
      manifest: {
        name: 'Kiswahili Safari',
        short_name: 'Safari',
        description: 'Listening & speaking Swahili trainer for life in Kenya (A2 → B2).',
        theme_color: '#0f766e',
        background_color: '#fffbeb',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        navigateFallback: 'index.html',
        // Lesson audio is not precached (~1300 clips): each clip is cached the first time it plays.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.endsWith('/audio/manifest.json'),
            handler: 'NetworkFirst',
            options: { cacheName: 'lesson-audio-manifest', networkTimeoutSeconds: 4 },
          },
          {
            urlPattern: ({ url }) => /\/audio\/[a-z0-9]+\.m4a$/.test(url.pathname),
            handler: 'CacheFirst',
            options: { cacheName: 'lesson-audio', expiration: { maxEntries: 3000 }, cacheableResponse: { statuses: [200] } },
          },
        ],
      },
    }),
  ],
  build: { chunkSizeWarningLimit: 900 },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
