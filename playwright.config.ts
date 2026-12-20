import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  use: {
    baseURL: process.env.TEST_ORIGIN ?? 'http://localhost:5173',
    channel: 'chrome',
    headless: true,
    trace: 'off',
  },
  workers: 1,
  timeout: 90000,
  reporter: 'list',
})
