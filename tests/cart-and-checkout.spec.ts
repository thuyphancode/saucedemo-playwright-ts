import { envConfig } from '../config/env.config.js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '../src/fixtures/base.fixture.js';
import type { CheckoutValidationCase } from '../src/test-data/types.js';

const checkoutValidationData = JSON.parse(
  readFileSync(join(process.cwd(), 'src/test-data/checkout.json'), 'utf-8'),
) as CheckoutValidationCase[];

test.describe('Cart & Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(envConfig.standardUser, envConfig.password);
    await inventoryPage.expectLoaded();
  });

  test('TC07 - Verify added items persist in Cart with matching name and price @smoke', async ({
    inventoryPage,
    cartPage,
  }) => {
    const addedItem = await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);
    await inventoryPage.openCart();

    await cartPage.expectLoaded();
    const cartItems = await cartPage.getCartItems();
    expect(cartItems).toEqual([
      {
        name: addedItem.name,
        price: addedItem.price,
        quantity: 1,
      },
    ]);
  });

  test('TC08 - Remove item from Cart updates count and list @regression', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.addItemByName('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    await cartPage.expectLoaded();
    await cartPage.expectItemCount(2);

    await cartPage.removeItemByName('Sauce Labs Backpack');
    await cartPage.expectItemCount(1);

    const remaining = await cartPage.getCartItems();
    expect(remaining.map((item) => item.name)).toEqual(['Sauce Labs Bike Light']);
  });

  for (const data of checkoutValidationData) {
    test(`TC09 - Checkout info validation (${data.caseName}) @regression`, async ({
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      await inventoryPage.addItemByName('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.proceedToCheckout();

      await checkoutPage.expectStepOneLoaded();
      await checkoutPage.fillShippingInfo({
        firstName: data.firstName,
        lastName: data.lastName,
        postalCode: data.postalCode,
      });
      await checkoutPage.continueToOverview();
      await checkoutPage.expectErrorMessage(data.expectedError);
    });
  }

  test('TC10 - Verify item total, 8% tax, and final total on Checkout Overview @regression', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const item1 = await inventoryPage.addItemByName('Sauce Labs Backpack');
    const item2 = await inventoryPage.addItemByName('Sauce Labs Bike Light');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.expectStepOneLoaded();
    await checkoutPage.fillShippingInfo({
      firstName: 'Thuy',
      lastName: 'Phan',
      postalCode: '700000',
    });
    await checkoutPage.continueToOverview();
    await checkoutPage.expectOverviewLoaded();

    const summary = await checkoutPage.getPriceSummary();
    const expectedSubtotal = Number((item1.price + item2.price).toFixed(2));
    const expectedTax = Number((expectedSubtotal * 0.08).toFixed(2));
    const expectedTotal = Number((expectedSubtotal + expectedTax).toFixed(2));

    expect(summary.itemTotal).toBeCloseTo(expectedSubtotal, 2);
    expect(summary.tax).toBeCloseTo(expectedTax, 2);
    expect(summary.total).toBeCloseTo(expectedTotal, 2);
  });

  test('TC11 - Complete end-to-end order checkout @smoke', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.expectStepOneLoaded();
    await checkoutPage.fillShippingInfo({
      firstName: 'Thuy',
      lastName: 'Phan',
      postalCode: '700000',
    });
    await checkoutPage.continueToOverview();
    await checkoutPage.expectOverviewLoaded();

    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });
});