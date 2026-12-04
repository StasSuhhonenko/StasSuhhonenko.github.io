/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Vitest reuses this file, so tests see the same plugins as the site.
  // The reference line at the top adds the types for this `test` block.
  test: {
    // jsdom: a browser imitation written in JavaScript (a `document`, elements,
    // events), so components can render without starting a real browser.
    environment: 'jsdom',
  },
})
