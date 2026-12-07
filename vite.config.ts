import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'KRAKEN — Apps para iPhone',
        short_name: 'KRAKEN',
        description: 'Descubra apps, jogos, emuladores e esporte.',
        lang: 'pt-BR',
        theme_color: '#08080d',
        background_color: '#08080d',
        display: 'standalone',
        start_url: '/',
        icons: []
      }
    })
  ]
});