import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

test('50 users concurrently fill and submit review the form', async ({ browser }) => {
    const BASE = 'http://localhost:4173';
    const TOTAL = 50;
    const BATCH = 10;

    const durations: number[] = [];
    const emailValidations: number[] = [];


    const runUser = async (i: number) => {
        const ctx  = await browser.newContext();

        const page = await ctx.newPage();
        const start = performance.now();
        await page.goto(BASE, { waitUntil: 'domcontentloaded' });
        await page.evaluate(() => {
            localStorage.clear();
            sessionStorage.clear();
        });
        await page.waitForSelector('#firstName');

        await test.step('fill name, email', async () => {
            await page.fill('#name', `User${i}`);
            const validationStart = performance.now();
            await page.fill('#personalEmail', `u${i}@ex.com`);

            await page.evaluate(() => {
                const el = document.getElementById('personalEmail');
                el?.dispatchEvent(new Event('input', { bubbles: true }));
                el?.dispatchEvent(new Event('change', { bubbles: true }));
            });

            await page.waitForFunction(() => {
                const el = document.getElementById('personalEmail');
                return el && !el.classList.contains('invalid');
            }, { timeout: 1000 });
            const validationEnd = performance.now();

            emailValidations.push(validationEnd-validationStart);
        });

        await test.step('upload image', async () => {
            await page.setInputFiles('#images', [resolve(__dirname, 'fixtures/main.jpg')]);
        });

        await page.fill('#reviewText', 'I had a fantastic time on this tour—highly recommend!');
        await page.click('button:has-text("Submit Review")');

        const duration = performance.now() - start;
        durations.push(duration);
        console.log(`User ${i} finished in ${duration.toFixed(0)} ms`);
        expect(duration).toBeLessThan(10000);

        await ctx.close();
    };

    //dispatching in batches of 10
    for (let offset = 0; offset < TOTAL; offset += BATCH) {
        const batch = Array.from(
            { length: Math.min(BATCH, TOTAL - offset) },
            (_, k) => runUser(offset + k)
        );
        await Promise.all(batch);
    }
    // summary logs
    const avg = durations.reduce((a, b) => a + b, 0) / durations.length;
    const max = Math.max(...durations);
    console.log(`--- Review Form Results ---`);
    console.log(`Average: ${avg.toFixed(0)} ms`);
    console.log(`Max: ${max.toFixed(0)} ms`);

    const avgEmailValidation = emailValidations.reduce((a, b) => a + b, 0) / emailValidations.length;
    const maxEmailValidation = Math.max(...emailValidations);
    console.log(`Average async email validation time: ${avgEmailValidation.toFixed(0)} ms`);
    console.log(`Max async email validation time: ${maxEmailValidation.toFixed(0)} ms`);

});