import { expect, test } from "../fixtures/test";
import { productNames } from "../test-data/products";

test.describe("Product Details Tests", () => {
  test("User can see the product description on the product details page", {
    tag: ["@regression", "@products", "@product-details"],
  }, async ({ productPage, productDetailsPage }) => {
    await productPage.viewProductDetailsLink(productNames.backpack).click();

    await expect(productDetailsPage.backToProductsLink).toBeVisible();
    await expect(productDetailsPage.productName).toHaveText(
      productNames.backpack,
    );
    await expect(productDetailsPage.productPrice).toHaveText("$29.99");
    await expect(productDetailsPage.productDescription).toBeVisible();
  });

  test("User can navigate to the product details by clicking the image", {
    tag: ["@critical", "@products", "@product-details"],
  }, async ({ productPage, productDetailsPage }) => {
    await productPage.viewProductImage(productNames.backpack).click();

    await expect(productDetailsPage.backToProductsLink).toBeVisible();
    await expect(productDetailsPage.productName).toHaveText(
      productNames.backpack,
    );
    await expect(productDetailsPage.productPrice).toHaveText("$29.99");
    await expect(productDetailsPage.productDescription).toBeVisible();
  });

  test("User can add a product to the cart from product details page", {
    tag: ["@critical", "@product-details", "@cart"],
  }, async ({ productPage, productDetailsPage, mainHeaderPage }) => {
    await productPage.viewProductDetailsLink(productNames.backpack).click();
    await expect(productDetailsPage.backToProductsLink).toBeVisible();
    await productDetailsPage.addToCartButton.click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, 1 items");
  });

  test("User can remove a product from the cart from product details page", {
    tag: ["@regression", "@product-details", "@cart"],
  }, async ({ productPage, productDetailsPage, mainHeaderPage }) => {
    await productPage.viewProductDetailsLink(productNames.backpack).click();
    await expect(productDetailsPage.backToProductsLink).toBeVisible();
    await productDetailsPage.addToCartButton.click();
    await productDetailsPage.removeFromCartButton.click();

    await expect(mainHeaderPage.cartLink).toHaveAccessibleName("Cart, empty");
  });

  test("User can navigate back to the products page from the product details page", {
    tag: ["@regression", "@products", "@product-details"],
  }, async ({ productPage, productDetailsPage }) => {
    await productPage.viewProductDetailsLink(productNames.backpack).click();
    await expect(productDetailsPage.backToProductsLink).toBeVisible();
    await productDetailsPage.backToProductsLink.click();

    await expect(productPage.inventoryContainer).toBeVisible();
  });
});
