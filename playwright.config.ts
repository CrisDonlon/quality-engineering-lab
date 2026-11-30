import { defineConfig } from '@playwright/test';
import appConfig from './apps/web/playwright.config';

export default defineConfig({
  ...appConfig,
  testDir: './apps/web/tests',
});
