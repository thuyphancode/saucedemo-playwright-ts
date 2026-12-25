import { envConfig } from '../config/env.config.js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from '../src/fixtures/base.fixture.js';
import type { InvalidLoginCase } from '../src/test-data/types.js';

const loginData = JSON.parse(
  readFileSync(join(process.cwd(), 'src/test-data/login.json'), 'utf-8'),
) as InvalidLoginCase[];

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC01 - Successful login with valid credentials @smoke', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(envConfig.standardUser, envConfig.password);
    await inventoryPage.expectLoaded();
  });

  test('TC02 - Failed login with locked-out account @regression', async ({ loginPage }) => {
    await loginPage.login(envConfig.lockedUser, envConfig.password);
    await loginPage.expectErrorMessage('Epic sadface: Sorry, this user has been locked out.');
  });

  for (const data of loginData) {
    test(`TC03 - Failed login (${data.caseName}) @regression`, async ({ loginPage }) => {
      await loginPage.login(data.username, data.password);
      await loginPage.expectErrorMessage(data.expectedError);
    });
  }
});