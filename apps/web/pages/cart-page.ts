import type { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartItem: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItem = page.locator('[data-test="inventory-item"]');
    this.continueShoppingButton = page.getByRole("button", {
      name: "Continue Shopping",
    });
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
  }

  removeFromCartButton(productName: string): Locator {
    return this.cartItem
      .filter({ has: this.page.getByText(productName, { exact: true }) })
      .getByRole("button", { name: "Remove", exact: true });
  }
}
