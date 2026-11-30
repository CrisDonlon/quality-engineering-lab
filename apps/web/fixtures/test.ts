
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';

type Fixtures = {
  authenticatedPage: undefined;
  inventoryPage: InventoryPage;
};

export const test = base.extend<Fixtures>({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const username = process.env.SAUCEDEMO_USERNAME;
    const password = process.env.SAUCEDEMO_PASSWORD;

    if (username === undefined || password === undefined) {
      throw new Error('SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD must be set.');
    }

    await loginPage.goto();
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/inventory\.html/);

    await use(undefined);
  },
  inventoryPage: async ({ page, authenticatedPage: _authenticatedPage }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect };
