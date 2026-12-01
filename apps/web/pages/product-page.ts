
import type { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly inventoryContainer: Locator;


  constructor(page: Page) {
    this.page = page;
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
  }
}
