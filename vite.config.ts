/// <reference types="vitest/config" />
/// <reference types="vite-react-ssg" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const CHARSET = /<meta charset="UTF-8"\s*\/?>/i

export default defineConfig({
  plugins: [react(), tailwindcss()],
  ssgOptions: {
    // `/et` → `et/index.html`, so GitHub Pages serves it at `/et/`.
    dirStyle: 'nested',
    // vite-react-ssg inserts the page's head tags before everything else in
    // <head>; the charset must stay within the first 1024 bytes.
    onPageRendered: (_route, html) =>
      html.replace(CHARSET, '').replace('<head>', '<head><meta charset="UTF-8">'),
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['src/**/*.browser.test.{ts,tsx}'],
    setupFiles: ['src/test-setup.ts'],
  },
})
