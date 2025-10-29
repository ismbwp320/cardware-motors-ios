import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './test/web',
  timeout: 120 * 1000, // 2 minutes
  retries: 0,
  use: {
    baseURL: 'http://localhost:8080', // or your deployed web URL
    headless: false, // see the browser for debugging
    actionTimeout: 120000, // 120 seconds per action
    navigationTimeout: 100000, // 100 seconds for page loads
    screenshot: 'only-on-failure',
    // ✅ Enable video recording
    video: {
      mode: 'on', // can also be 'retain-on-failure' or 'off'
      size: { width: 1280, height: 720 },
    },
    contextOptions: {
      recordVideo: {
        dir: 'test-results/videos',
      },
    },
  },
  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 14'] },
    // },
  ],
  reporter: [['html', { open: 'never' }]], // built-in HTML report
});
