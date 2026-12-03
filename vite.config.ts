import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // 상대 경로: GitHub Pages, itch.io 같은 하위 경로에서도 동작
  base: './',
  plugins: [react(), tailwindcss()],
});
