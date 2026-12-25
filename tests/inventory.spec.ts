import { envConfig } from '../config/env.config.js';
import { test, expect } from '../src/fixtures/base.fixture.js';

test.describe('Inventory & Sorting', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(envConfig.standardUser, envConfig.password);
    await inventoryPage.expectLoaded();
  });

  test('TC04 - Sort products by Name (A-Z and Z-A) @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');
    const namesAsc = await inventoryPage.getProductNames();
    const expectedAsc = [...namesAsc].sort((a, b) => a.localeCompare(b));
    expect(namesAsc).toEqual(expectedAsc);

    await inventoryPage.sortBy('za');
    const namesDesc = await inventoryPage.getProductNames();
    const expectedDesc = [...namesDesc].sort((a, b) => b.localeCompare(a));
    expect(namesDesc).toEqual(expectedDesc);
  });

  test('TC05 - Sort products by Price (Low to High) @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getProductPrices();
    const expectedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(expectedPrices);
  });

  test('TC06 - Add and remove products on Inventory page @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);

    await inventoryPage.addItemByName('Sauce Labs Bike Light');
    await inventoryPage.expectCartCount(2);

    await inventoryPage.removeItemByName('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);

    await inventoryPage.removeItemByName('Sauce Labs Bike Light');
    await inventoryPage.expectCartCount(0);
  });
});