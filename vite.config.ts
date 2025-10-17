import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // FIX: __dirname is not available in ES modules. Use import.meta.url to create an absolute path.
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
});
