
import { test, expect } from '@playwright/test';
import { loginBeforeEach } from '../hooks/sauce-demo.hooks';
import { getProductNames, getProductPrices } from '../utils/product-utils';

test.beforeEach(loginBeforeEach);

test('Verify products are sorted by name A to Z', async ({ page }) => {

    await page.locator('[data-test="product-sort-container"]').selectOption('az');

    const productNames = await getProductNames(page);

    const sortedNames = [...productNames].sort((a, b) =>
        a.localeCompare(b)
    );

    expect(productNames).toEqual(sortedNames);
});

test('Verify products are sorted by price low to high', async ({ page }) => {

    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const productPrices = await getProductPrices(page);

    const sortedPrices = [...productPrices].sort((a, b) => a - b);

    expect(productPrices).toEqual(sortedPrices);
});