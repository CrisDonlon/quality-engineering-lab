import type { Page, Locator } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutContainer = page.locator(
      '[data-test="checkout-info-container"]',
    );
  }
}
