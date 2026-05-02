
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    open: true
  },
  preview: {
    port: 4173,
    host: true, // This allows you to see the "built" version on your phone
    open: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  }
});
