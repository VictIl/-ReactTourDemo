import { test, expect } from '@playwright/test';

test('50 users concurrently fill and submit the booking form (batched, with CSS intact)', async ({ browser }) => {
    const BASE      = 'http://localhost:4173';
    const TOTAL     = 50;
    const BATCH     = 10;
    const IMG_GLOB  = '**/*.{png,jpg,jpeg,gif,webp,svg}';
    const durations: number[] = [];
    const ajaxDurations: number[] = [];

    const runUser = async (i: number) => {
        const ctx  = await browser.newContext();
        // blocking images
        await ctx.route(IMG_GLOB, route => route.abort());

        const page = await ctx.newPage();
        const start = performance.now();

        await page.goto(BASE, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#firstName');

        await page.fill('#firstName', `Test${i}`);
        await page.fill('#lastName',  'User');
        await page.fill('#email',     `test${i}@example.com`);
        await page.fill('#phoneNumber','1234567890');
        await page.click('button:has-text("Next")');

        await page.selectOption('#country', { label: 'USA' });
        const cityStart = performance.now();
        await page.waitForResponse(r => r.url().includes('/cities') && r.status() === 200);
        await page.selectOption('#city',    { label: 'New York' });
        const cityEnd = performance.now();
        const cityDuration = cityEnd - cityStart;
        ajaxDurations.push(cityDuration);

        await page.fill('#tourType', 'Walk');
        const tourStart = performance.now();
        await page.waitForResponse(r => r.url().includes('/autocomplete-tours') && r.status() === 200);
        const tourEnd = performance.now();
        const tourDuration = tourEnd - tourStart;
        ajaxDurations.push(tourDuration);
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');

        await page.fill('#numberOfGuests','3');
        await page.fill('#startDate',     '2025-07-01');
        await page.fill('#endDate',       '2025-07-10');
        await page.click('button:has-text("Next")');

        await page.check('input[value="Credit Card"]');
        await page.fill('#cardNumber', '4111111111111111');
        await page.click('button:has-text("Next")');

        await page.check('#agreeToTerms');
        await page.click('button:has-text("Book Now")');

        // recording time to assert performance
        const duration = performance.now() - start;
        durations.push(duration);
        console.log(`User ${i} finished in ${duration.toFixed(0)} ms`);
        expect(duration).toBeLessThan(16000);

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
    const avg = durations.reduce((sum, d) => sum + d, 0) / durations.length;
    const max = Math.max(...durations);
    console.log(`--- Performance Results ---`);
    console.log(`Users simulated: ${TOTAL}`);
    console.log(`Average time per user: ${avg.toFixed(0)} ms`);
    console.log(`Max time per user: ${max.toFixed(0)} ms`);
    const ajaxAvg = ajaxDurations.reduce((sum, d) => sum + d, 0) / ajaxDurations.length;
    const ajaxMax = Math.max(...ajaxDurations);

    console.log(`--- AJAX Field Performance ---`);
    console.log(`Average AJAX field load: ${ajaxAvg.toFixed(0)} ms`);
    console.log(`Max AJAX field load: ${ajaxMax.toFixed(0)} ms`);

});

