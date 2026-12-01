import type { Page, Locator } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly inventoryContainer: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  addToCartButton(productName: string): Locator {
    return this.page
      .locator(".inventory_item")
      .filter({ has: this.page.getByText(productName, { exact: true }) })
      .getByRole("button", { name: "Add to cart", exact: true });
  }

  removeFromCartButton(productName: string): Locator {
    return this.page
      .locator(".inventory_item")
      .filter({ has: this.page.getByText(productName, { exact: true }) })
      .getByRole("button", { name: "Remove", exact: true });
  }
}
