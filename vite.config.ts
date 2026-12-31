import path from "path"
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    hmr: {
      overlay: true,
    },
    watch: {
      ignored: ['**/node_modules/**', '**/dist/**', '**/.git/**', '**/public/harbor-assets/**'],
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Add this to handle image assets
  assetsInclude: ['**/*.jpg', '**/*.jpeg', '**/*.png', '**/*.avif', '**/*.webp', '**/*.svg', '**/*.gif', '**/*.ico'],
});
