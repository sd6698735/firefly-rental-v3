import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: ['es2020', 'chrome80', 'safari13.1'],
    cssTarget: ['chrome80', 'safari13.1'],
  },
});
