import { test, expect } from '@playwright/test';

//Example 1: The Hello World! element already exists in the DOM but is hidden
test('Verify hidden element becomes visible after clicking Start', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    await page.getByRole('button', { name: 'Start' }).click();

    await expect(page.locator('#finish h4')).toHaveText('Hello World!');
});

//Example 2: The Hello World! element does not exist in the DOM initially. It is created after clicking Start.
test('Verify dynamically rendered element after clicking Start', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');

    await expect(page.locator('#finish h4')).toBeHidden();

    await page.getByRole('button', { name: 'Start' }).click();

    await expect(page.locator('#finish h4')).toHaveText('Hello World!', {
        timeout: 10000
    });
});