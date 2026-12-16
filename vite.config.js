import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Built for a GitHub Pages project site: https://<user>.github.io/unit-17-react/
// `npm run dev` keeps serving from "/" so local development stays at http://localhost:5173
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/unit-17-react/' : '/',
  plugins: [react()],
}));
