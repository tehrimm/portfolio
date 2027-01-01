import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Normalize base path so it always ends with '/' (e.g. '/portfolio' -> '/portfolio/').
// GitHub Actions' configure-pages action outputs base_path without a trailing slash,
// which would otherwise break `${import.meta.env.BASE_URL}file.pdf` concatenations.
const rawBase = process.env.VITE_BASE_PATH || './';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
