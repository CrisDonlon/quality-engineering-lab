import { expect, test } from "../fixtures/test";
import { productNames } from "../test-data/products";

test.describe("Products", () => {
  test("Adding a product places that product in the cart", {
    tag: ["@smoke", "@products", "@cart"],
  }, async ({ productPage, mainHeaderPage, cartPage }) => {
    await productPage.addToCartButton(productNames.backpack).click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, 1 items");
    await mainHeaderPage.cartLink.click();

    await expect(cartPage.cartProduct(productNames.backpack)).toHaveCount(1);
  });

  test("Adding two products updates the cart badge", {
    tag: ["@regression", "@products", "@cart"],
  }, async ({ productPage, mainHeaderPage }) => {
    await productPage.addToCartButton(productNames.backpack).click();
    await productPage.addToCartButton(productNames.bikeLight).click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, 2 items");
  });

  test("Removing the only product empties the cart badge", {
    tag: ["@regression", "@products", "@cart"],
  }, async ({ productPage, mainHeaderPage }) => {
    await productPage.addToCartButton(productNames.backpack).click();
    await productPage.removeFromCartButton(productNames.backpack).click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, empty");
  });

  test("Removing one product leaves the other product in the cart", {
    tag: ["@critical", "@products", "@cart"],
  }, async ({ productPage, mainHeaderPage, cartPage }) => {
    await productPage.addToCartButton(productNames.backpack).click();
    await productPage.addToCartButton(productNames.bikeLight).click();
    await productPage.removeFromCartButton(productNames.backpack).click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, 1 items");
    await mainHeaderPage.cartLink.click();

    await expect(cartPage.cartProduct(productNames.backpack)).toHaveCount(0);
    await expect(cartPage.cartProduct(productNames.bikeLight)).toHaveCount(1);
  });
});
