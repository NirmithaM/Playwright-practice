import { test, expect } from '@playwright/test';

test('Verify checkbox selection and deselection', async ({ page }) => {

    // Navigate to checkbox page
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    // Locate all checkboxes
    const checkboxes = page.locator('input[type="checkbox"]');

    // Select first checkbox
    await checkboxes.nth(0).check();

    // Verify first checkbox is selected
    await expect(checkboxes.nth(0)).toBeChecked();

    // Deselect second checkbox
    await checkboxes.nth(1).uncheck();

    // Verify second checkbox is not selected
    await expect(checkboxes.nth(1)).not.toBeChecked();
});