import type { Page } from '@playwright/test';

export async function getProductNames(page: Page): Promise<string[]> {
    return await page.locator('.inventory_item_name').allTextContents();
}

export async function getProductPrices(page: Page): Promise<number[]> {
    const priceTexts = await page.locator('.inventory_item_price').allTextContents();

    return priceTexts.map(price => Number(price.replace('$', '')));
}