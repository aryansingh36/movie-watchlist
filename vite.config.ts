/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Must match your GitHub repository name, e.g. https://<user>.github.io/movie-watchlist/
  base: '/movie-watchlist/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
  },
});
