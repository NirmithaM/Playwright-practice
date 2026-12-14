import { test, expect } from '@playwright/test';

test('Verify browser navigation', async ({ page }) => {

    // Navigate to the first website
    await page.goto('https://example.com');

    // Verify page title
    await expect(page).toHaveTitle('Example Domain');

    // Navigate to another website
    await page.goto('https://the-internet.herokuapp.com');

    // Verify current URL
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/');

    // Navigate back
    await page.goBack();

    // Verify previous page
    await expect(page).toHaveURL('https://example.com/');

    // Navigate forward
    await page.goForward();

    // Verify current page again
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/');

    // Reload the page
    await page.reload();

    // Verify page title
    await expect(page).toHaveTitle('The Internet');
});