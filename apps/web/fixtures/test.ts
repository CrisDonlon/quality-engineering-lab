
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { ProductPage } from '../pages/product-page';

type Fixtures = {
  authenticatedPage: undefined;
  productPage: ProductPage;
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
  productPage: async ({ page, authenticatedPage: _authenticatedPage }, use) => {
    await use(new ProductPage(page));
  },
});

export { expect };
