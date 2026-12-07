import { test, expect } from "../fixtures/test";

test.describe("Cart Tests", () => {
  test.beforeEach(async ({ productPage, mainHeaderPage }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click();
    await productPage.addToCartButton("Sauce Labs Bike Light").click();
    await mainHeaderPage.cartLink.click();
  });

  test("User can view the items in their cart", async ({ cartPage }) => {
    await expect(cartPage.page).toHaveURL(/cart\.html/);
    await expect(cartPage.cartItem).toHaveCount(2);
  });

  test("User can remove an item from their cart", async ({ cartPage }) => {
    await cartPage.removeFromCartButton("Sauce Labs Backpack").click();

    await expect(cartPage.cartItem).toHaveCount(1);
  });

  test("User can remove all items from their cart", async ({ cartPage }) => {
    await cartPage.removeFromCartButton("Sauce Labs Backpack").click();
    await cartPage.removeFromCartButton("Sauce Labs Bike Light").click();

    await expect(cartPage.cartItem).toHaveCount(0);
  });

  test("User can navigate back to the products page from the cart", async ({
    cartPage,
    productPage,
  }) => {
    await cartPage.continueShoppingButton.click();

    await expect(productPage.page).toHaveURL(/inventory\.html/);
    await expect(productPage.inventoryContainer).toBeVisible();
  });

  test("User can proceed to checkout from the cart", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.checkoutButton.click();

    await expect(checkoutPage.page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.checkoutContainer).toBeVisible();
  });
});
