import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const ws5Background = 'C:/Users/PC/Downloads/ws5.png';

const ws5AssetPlugin = {
  name: 'ws5-background',
  configureServer(server) {
    server.middlewares.use('/ws5.png', (_request, response) => {
      response.setHeader('Content-Type', 'image/png');
      response.end(readFileSync(ws5Background));
    });
  },
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'ws5.png',
      source: readFileSync(ws5Background)
    });
  }
};

export default defineConfig({
  plugins: [react(), ws5AssetPlugin],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 250,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom']
        }
      }
    }
  }
});
