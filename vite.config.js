import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path defaults to './' so builds work cleanly on GitHub Pages
// whether hosted at https://<user>.github.io/ or https://<user>.github.io/<repo>/.
// Can also be overridden in CI with VITE_BASE_PATH.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
