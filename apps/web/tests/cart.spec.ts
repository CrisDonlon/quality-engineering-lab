import { expect, test } from "../fixtures/test";
import { productNames } from "../test-data/products";

test.describe("Cart Tests", () => {
  test.beforeEach(async ({ productPage, mainHeaderPage }) => {
    await productPage.addToCartButton(productNames.backpack).click();
    await productPage.addToCartButton(productNames.bikeLight).click();
    await mainHeaderPage.cartLink.click();
  });

  test("User can view the items in their cart", {
    tag: ["@smoke", "@cart"],
  }, async ({ cartPage }) => {
    await expect(cartPage.page).toHaveURL(/cart\.html/);
    await expect(cartPage.cartItem).toHaveCount(2);
    await expect(cartPage.cartProduct(productNames.backpack)).toHaveCount(1);
    await expect(cartPage.cartProduct(productNames.bikeLight)).toHaveCount(1);
  });

  test("Removing an item leaves the other product in the cart", {
    tag: ["@critical", "@cart"],
  }, async ({ cartPage }) => {
    await cartPage.removeFromCartButton(productNames.backpack).click();

    await expect(cartPage.cartItem).toHaveCount(1);
    await expect(cartPage.cartProduct(productNames.backpack)).toHaveCount(0);
    await expect(cartPage.cartProduct(productNames.bikeLight)).toHaveCount(1);
  });

  test("User can remove all items from their cart", {
    tag: ["@regression", "@cart"],
  }, async ({ cartPage }) => {
    await cartPage.removeFromCartButton(productNames.backpack).click();
    await cartPage.removeFromCartButton(productNames.bikeLight).click();

    await expect(cartPage.cartItem).toHaveCount(0);
    await expect(cartPage.cartProduct(productNames.backpack)).toHaveCount(0);
    await expect(cartPage.cartProduct(productNames.bikeLight)).toHaveCount(0);
  });

  test("User can navigate back to the products page from the cart", {
    tag: ["@regression", "@cart", "@products"],
  }, async ({ cartPage, productPage }) => {
    await cartPage.continueShoppingButton.click();

    await expect(productPage.page).toHaveURL(/inventory\.html/);
    await expect(productPage.inventoryContainer).toBeVisible();
  });

  test("User can proceed to checkout from the cart", {
    tag: ["@smoke", "@cart", "@checkout"],
  }, async ({ cartPage, checkoutPage }) => {
    await cartPage.checkoutButton.click();

    await expect(checkoutPage.page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.checkoutContainer).toBeVisible();
  });
});
