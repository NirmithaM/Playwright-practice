import { test, expect } from '@playwright/test';

test('Verify radio button selection', async ({ page }) => {

    await page.goto('https://demoqa.com/radio-button');

    // Locate Yes radio button
    const yesRadio = page.getByText('Yes', { exact: true });

    // Select Yes radio button
    await yesRadio.click();

    // Verify selected result
    await expect(page.locator('.text-success')).toHaveText('Yes');

    // Locate Impressive radio button
    const impressiveRadio = page.getByText('Impressive', { exact: true });

    // Select Impressive radio button
    await impressiveRadio.click();

    // Verify selected result
    await expect(page.locator('.text-success')).toHaveText('Impressive');
});
