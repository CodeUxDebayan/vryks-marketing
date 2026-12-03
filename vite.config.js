import { defineConfig } from 'vite';

export default defineConfig({
  root: 'dist',
  publicDir: false,
  build: {
    outDir: '../out',
    emptyOutDir: true,
  },
});
