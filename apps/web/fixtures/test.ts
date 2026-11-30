
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';

type Fixtures = {
  authenticatedPage: void;
  inventoryPage: InventoryPage;
};

export const test = base.extend<Fixtures>({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      process.env.SAUCEDEMO_USERNAME!,
      process.env.SAUCEDEMO_PASSWORD!,
    );

    await expect(page).toHaveURL(/inventory\.html/);

    await use();
  },
  inventoryPage: async ({ page, authenticatedPage }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect };
