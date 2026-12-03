import { test, expect } from "../fixtures/test";

test.describe("Product Page Tests", () => {
  test("User can add a product to the cart", async ({
    productPage,
    mainHeaderPage,
  }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, 1 items");
  });

  test("User can add two products to the cart", async ({
    productPage,
    mainHeaderPage,
  }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click();
    await productPage.addToCartButton("Sauce Labs Bike Light").click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, 2 items");
  });

  test("User can remove a product from the cart", async ({
    productPage,
    mainHeaderPage,
  }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click();
    await productPage.removeFromCartButton("Sauce Labs Backpack").click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, empty");
  });

  test("User can remove from a multi-product cart", async ({
    productPage,
    mainHeaderPage,
  }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click();
    await productPage.addToCartButton("Sauce Labs Bike Light").click();
    await productPage.removeFromCartButton("Sauce Labs Backpack").click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, 1 items");
  });
});
