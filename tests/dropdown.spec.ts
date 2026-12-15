import { test, expect } from '@playwright/test';
import { loginBeforeEach } from '../hooks/sauce-demo.hooks';
import { InventoryPage } from '../pages/inventory.page';

test.beforeEach(loginBeforeEach);

test('Verify products are sorted by name A to Z', async ({ page }) => {

    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('az');

    const productNames = await inventoryPage.getProductNames();

    const sortedNames = [...productNames].sort((a, b) =>
        a.localeCompare(b)
    );

    expect(productNames).toEqual(sortedNames);
});

test('Verify products are sorted by price low to high', async ({ page }) => {

    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('lohi');

    const productPrices = await inventoryPage.getProductPrices();

    const sortedPrices = [...productPrices].sort((a, b) => a - b);

    expect(productPrices).toEqual(sortedPrices);
});