import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pagesPlugin } from './build/pages';

export default defineConfig({
  plugins: [react(), pagesPlugin()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
