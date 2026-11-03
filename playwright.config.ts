import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const sauceDemoUrl = 'https://www.saucedemo.com/';

export default defineConfig({
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: 'dev',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.DEV_BASE_URL ?? sauceDemoUrl,
      },
    },
    {
      name: 'qa',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.QA_BASE_URL ?? sauceDemoUrl,
      },
    },
    {
      name: 'stage',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.STAGE_BASE_URL ?? sauceDemoUrl,
      },
    },
  ],
});
