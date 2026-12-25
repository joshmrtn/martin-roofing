import { defineConfig, devices } from '@playwright/test';

// Its own port, so it doesn't clash with `pnpm dev` or `pnpm serve`.
const port = 8799;
const baseURL = `http://127.0.0.1:${port}`;

// Browser checks of the built site in `out/`, served by Wrangler as in
// production. Run after `pnpm build` with `pnpm test:browser`.
export default defineConfig({
  testDir: 'checks/browser',
  fullyParallel: true,
  // Fails CI if a `test.only` was left in.
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL,
    // Jumps and reveals finish at once, so nothing is measured mid-motion.
    contextOptions: { reducedMotion: 'reduce' },
    // Replay a failure with `pnpm exec playwright show-trace <trace.zip>`.
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `pnpm exec wrangler dev --ip 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
