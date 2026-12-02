import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  // "@/" means the src folder, so imports never need ../../../
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5173, open: true },
  css: {
    preprocessorOptions: {
      // Bootstrap 5.3 still uses older Sass features; hide those warnings
      scss: { quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function', 'mixed-decls'] },
    },
  },
});
