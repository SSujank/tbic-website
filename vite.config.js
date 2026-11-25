import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
  css: {
    preprocessorOptions: {
      // Bootstrap 5.3 still uses older Sass features; hide those warnings
      scss: { quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function', 'mixed-decls'] },
    },
  },
});
