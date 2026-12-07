// Браузерні тести форм. Браузер — встановлений Chrome, тож окремо завантажувати Chromium не потрібно.
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: 'http://127.0.0.1:5190', channel: 'chrome', locale: 'uk-UA' },
  webServer: { command: 'node scripts/serve.mjs 5190', url: 'http://127.0.0.1:5190/index.html' }
});
