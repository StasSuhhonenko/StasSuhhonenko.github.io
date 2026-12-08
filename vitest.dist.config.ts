import { defineConfig } from 'vitest/config'

// Separate from vite.config.ts: these tests read dist/, so they run after `pnpm build`.
export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['checks/**/*.test.ts'],
  },
})
