import { defineConfig } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '#shadcn-lib': path.resolve(__dirname, './src/shadcn'),
      '#shadcn-ui': path.resolve(__dirname, './src/shadcn/ui'),
    },
  },
});
