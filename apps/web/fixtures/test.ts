import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login-page";
import { ProductPage } from "../pages/product-page";
import { MainHeaderPage } from "../pages/main-header-page";
import { ProductDetailsPage } from "../pages/product-details-page";
import { CartPage } from "../pages/cart-page";
import { CheckoutPage } from "../pages/checkout-page";

type Fixtures = {
  loginPage: LoginPage;
  authenticatedPage: undefined;
  productPage: ProductPage;
  mainHeaderPage: MainHeaderPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  authenticatedPage: async ({ page, loginPage }, use) => {
    const username = process.env.SAUCEDEMO_USERNAME;
    const password = process.env.SAUCEDEMO_PASSWORD;

    if (username === undefined || password === undefined) {
      throw new Error("SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD must be set.");
    }

    await loginPage.goto();
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/inventory\.html/);

    await use(undefined);
  },
  productPage: async ({ page, authenticatedPage: _authenticatedPage }, use) => {
    await use(new ProductPage(page));
  },
  productDetailsPage: async (
    { page, authenticatedPage: _authenticatedPage },
    use,
  ) => {
    await use(new ProductDetailsPage(page));
  },
  mainHeaderPage: async (
    { page, authenticatedPage: _authenticatedPage },
    use,
  ) => {
    await use(new MainHeaderPage(page));
  },
  cartPage: async ({ page, authenticatedPage: _authenticatedPage }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async (
    { page, authenticatedPage: _authenticatedPage },
    use,
  ) => {
    await use(new CheckoutPage(page));
  },
});

export { expect };
