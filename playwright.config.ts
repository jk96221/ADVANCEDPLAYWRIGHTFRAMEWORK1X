import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

function resolveBaseURL(): string {
if (process.env.BASE_URL) return process.env.BASE_URL;

const env = (process.env.TTA_ENV || 'qa').toLowerCase();

switch (env) {
  
  case 'dev':
  case 'local':
    return process.env.DEV_BASE_URL || 'http://localhost:3000';
  case 'stg':
  case 'stage':
  case 'staging':
    return process.env.STG_BASE_URL || 'https://stage.thetestingacademy.com';
  case 'prod':
  case 'production':
    return process.env.PROD_BASE_URL || 'https://app.thetestingacademy.com';
  case 'qa':
  default:
     return process.env.QA_BASE_URL || 'https://app.thetestingacademy.com';

}
}

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './src/tests/',
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  retries: isCI ? 2 : 0,
  workers: isCI ? 4 : 6,
  reporter: [
    ['./src/utils/CustomTTAReporter.ts'],
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile : 'playwright-report.json' }],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    ['list'],

   ],
  use: {
    baseURL: resolveBaseURL(),
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  }
});



