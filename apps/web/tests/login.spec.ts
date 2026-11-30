
import { test, expect } from '../fixtures/test';

test('authenticated user can view inventory', async ({ inventoryPage }) => {
  await expect(inventoryPage.inventoryContainer).toBeVisible();
});
