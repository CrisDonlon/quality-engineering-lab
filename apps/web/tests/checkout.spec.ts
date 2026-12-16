import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";
import { expect, test } from "../fixtures/test";
import { checkoutFormData } from "../test-data/checkout";
import { productNames } from "../test-data/products";

test.describe("Checkout Tests", () => {
  test.beforeEach(async ({ productPage, mainHeaderPage, cartPage }) => {
    await productPage.addToCartButton(productNames.backpack).click();
    await productPage.addToCartButton(productNames.bikeLight).click();
    await mainHeaderPage.cartLink.click();
    await cartPage.checkoutButton.click();
  });

  test("User can enter their information and move forward to the checkout overview page", {
    tag: ["@critical", "@checkout"],
  }, async ({ checkoutPage }) => {
    await checkoutPage.fillCheckoutInformation(checkoutFormData);
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.checkoutOverviewContainer).toBeVisible();
  });

  test("Checkout requires each customer information field", {
    tag: ["@regression", "@checkout"],
  }, async ({ checkoutPage }) => {
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.errorMessage).toContainText(
      "First Name is required",
    );

    await checkoutPage.firstNameInput.fill(checkoutFormData.firstName);
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText(
      "Last Name is required",
    );

    await checkoutPage.lastNameInput.fill(checkoutFormData.lastName);
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText(
      "Postal Code is required",
    );
  });

  test("User can navigate back to the cart page from the checkout page", {
    tag: ["@regression", "@checkout", "@cart"],
  }, async ({ checkoutPage, cartPage }) => {
    await checkoutPage.cancelButton.click();

    await expect(cartPage.page).toHaveURL(/cart\.html/);
    await expect(cartPage.cartItem).toHaveCount(2);
  });

  test("User can complete the checkout process and view the confirmation page", {
    tag: ["@critical", "@checkout"],
  }, async ({ checkoutPage }) => {
    await checkoutPage.fillCheckoutInformation(checkoutFormData);
    await checkoutPage.continueButton.click();
    await checkoutPage.finishButton.click();

    await expect(checkoutPage.page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.checkoutCompleteHeader).toHaveText(
      "Thank you for your order!",
    );
  });

  test("User can download a PDF order from the confirmation page", {
    tag: ["@critical", "@checkout"],
  }, async ({ checkoutPage }) => {
    await test.step("Prepare an order with the expected products", async () => {
      await checkoutPage.fillCheckoutInformation(checkoutFormData);
      await checkoutPage.continueButton.click();

      await expect(
        checkoutPage.checkoutOverviewContainer.getByText(
          productNames.backpack,
          {
            exact: true,
          },
        ),
      ).toBeVisible();
      await expect(
        checkoutPage.checkoutOverviewContainer.getByText(
          productNames.bikeLight,
          { exact: true },
        ),
      ).toBeVisible();
      await expect(checkoutPage.subtotal).toHaveText("Item total: $39.98");
      await expect(checkoutPage.tax).toHaveText("Tax: $3.20");
      await expect(checkoutPage.total).toHaveText("Total: $43.18");

      await checkoutPage.finishButton.click();
      await expect(checkoutPage.checkoutCompleteHeader).toHaveText(
        "Thank you for your order!",
      );
      await expect(checkoutPage.generatePdfOrderButton).toBeVisible();
    });

    const download = await test.step("Download the PDF order", async () => {
      const downloadPromise = checkoutPage.page.waitForEvent("download");
      await checkoutPage.generatePdfOrderButton.click();
      return downloadPromise;
    });

    await test.step("Verify the PDF contains the expected order details", async () => {
      expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
      expect(await download.failure()).toBeNull();

      const parser = new PDFParse({
        data: await readFile(await download.path()),
      });
      try {
        const { text } = await parser.getText();

        const orderText = text.replace(/\s+/g, " ");
        expect(orderText).toContain(productNames.backpack);
        expect(orderText).toContain("$29.99");
        expect(orderText).toContain(productNames.bikeLight);
        expect(orderText).toContain("$9.99");
        expect(orderText).toContain("$39.98");
        expect(orderText).toContain("$3.20");
        expect(orderText).toContain("$43.18");
      } finally {
        await parser.destroy();
      }
    });
  });
});
