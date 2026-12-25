import { envConfig } from '../config/env.config.js';
import { test, expect } from '../src/fixtures/base.fixture.js';

test.describe('Session & Route Protection', () => {
  test('TC12 - Logout clears session and blocks direct inventory access @smoke', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(envConfig.standardUser, envConfig.password);
    await inventoryPage.expectLoaded();

    await inventoryPage.logout();
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);

    await page.goto('/inventory.html');
    await loginPage.expectErrorMessage(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );
  });

  test('TC13 - Unauthenticated user is redirected to login on protected routes @regression', async ({
    page,
    loginPage,
  }) => {
    await page.goto('/inventory.html');
    await loginPage.expectErrorMessage(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );

    await page.goto('/cart.html');
    await loginPage.expectErrorMessage(
      "Epic sadface: You can only access '/cart.html' when you are logged in.",
    );
  });
});