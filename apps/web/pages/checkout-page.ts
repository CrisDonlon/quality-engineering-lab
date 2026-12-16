import type { Locator, Page } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutContainer: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly checkoutOverviewContainer: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly errorMessage: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;
  readonly checkoutCompleteHeader: Locator;
  readonly generatePdfOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutContainer = page.locator(
      '[data-test="checkout-info-container"]',
    );
    this.firstNameInput = page.getByPlaceholder("First Name");
    this.lastNameInput = page.getByPlaceholder("Last Name");
    this.postalCodeInput = page.getByPlaceholder("Zip/Postal Code");
    this.continueButton = page.getByRole("button", { name: "Continue" });
    this.checkoutOverviewContainer = page.locator(
      '[data-test="checkout-summary-container"]',
    );
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.cancelButton = page.getByRole("button", { name: "Cancel" });
    this.finishButton = page.getByRole("button", { name: "Finish" });
    this.checkoutCompleteHeader = page.locator('[data-test="complete-header"]');
    this.generatePdfOrderButton = page.getByRole("button", {
      name: /generate pdf order/i,
    });
  }

  async fillCheckoutInformation({
    firstName,
    lastName,
    postalCode,
  }: {
    firstName: string;
    lastName: string;
    postalCode: string;
  }): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }
}
