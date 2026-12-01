
import { test, expect } from '../fixtures/test';

test('User can login and see the product page', async ({ productPage }) => {
  await expect(productPage.inventoryContainer).toBeVisible();
});
