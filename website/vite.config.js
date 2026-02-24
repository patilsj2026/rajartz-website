import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Keep images as separate files so the browser can cache them individually
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        // Split vendor code so the app shell is tiny
        manualChunks: (id) => {
          if (id.includes('node_modules/framer-motion')) return 'framer-motion';
          if (id.includes('node_modules/react')) return 'react-vendor';
        },
      },
    },
  },
});