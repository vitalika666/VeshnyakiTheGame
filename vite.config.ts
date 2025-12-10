import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Это критически важно для APK (аналог homepage: ".")
  build: {
    outDir: 'build', // Папка, куда соберется игра
    assetsDir: 'assets',
  },
  server: {
    host: true
  }
});