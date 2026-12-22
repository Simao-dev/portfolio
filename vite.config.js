import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  base:'/portfolio/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projeto: resolve(__dirname, 'src/pages/projeto.html'),
        login: resolve(__dirname, 'src/pages/login.html'),
        admin: resolve(__dirname, 'src/pages/admin.html'), 
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});