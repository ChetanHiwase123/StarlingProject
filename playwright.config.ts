import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  timeout: 60_000,

  expect: {
    timeout: 10_000
  },

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  forbidOnly: !!process.env.CI,

  outputDir: 'test-results',

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }]
  ],

  use: {
    baseURL: ENV.BASE_URL,

    headless: true,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure'
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    }
  ]
});