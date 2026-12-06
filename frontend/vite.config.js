import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Forward any request starting with /api to the backend (avoids CORS issues in development)
    proxy: { '/api': 'http://localhost:5000' },
  },
});