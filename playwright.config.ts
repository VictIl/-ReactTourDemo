import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: 'playwright-tests',
    workers: 1,
    timeout: 3 * 60 * 1000,
    fullyParallel: false,
    use: {
        baseURL: 'http://localhost:4173',
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});