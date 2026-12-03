import type { Page, Locator } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly inventoryContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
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

  viewProductDetailsLink(productName: string): Locator {
    return this.page
      .getByRole("button", {
        name: `View details for ${productName}`,
      })
      .filter({ hasText: productName });
  }

  viewProductImage(productName: string): Locator {
    return this.page.getByRole("img", {
      name: productName,
      exact: true,
    });
  }
}
