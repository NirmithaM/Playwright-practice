
import { test, expect } from '@playwright/test';

test('Verify JavaScript alert', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Listen for the dialog event
    page.on('dialog', async (dialog) => {

        // Verify alert message
        expect(dialog.message()).toBe('I am a JS Alert');

        // Accept the alert
        await dialog.accept();
    });

    // Click the JS Alert button
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();

    // Verify the result
    await expect(page.locator('#result'))
        .toHaveText('You successfully clicked an alert');
});




//Confirm dialog — Accept
test('Verify JavaScript confirm dialog - Accept', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async (dialog) => {
        
        //returns the dialog type, such as alert, confirm or prompt
        expect(dialog.type()).toBe('confirm');

        expect(dialog.message()).toBe('I am a JS Confirm');

        await dialog.accept();
    });

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

    await expect(page.locator('#result'))
        .toHaveText('You clicked: Ok');
});


//Confirm dialog — Dismiss

test('Verify JavaScript confirm dialog - Dismiss', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async (dialog) => {

        await dialog.dismiss();
    });

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

    await expect(page.locator('#result'))
        .toHaveText('You clicked: Cancel');
});




//Prompt dialog — Enter text
test('Verify JavaScript prompt dialog', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async (dialog) => {

        expect(dialog.type()).toBe('prompt');

        expect(dialog.message()).toBe('I am a JS prompt');

        await dialog.accept('Playwright Testing');
    });

    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

    await expect(page.locator('#result'))
        .toHaveText('You entered: Playwright Testing');
});
