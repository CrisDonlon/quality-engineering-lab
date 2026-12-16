import { expect, test } from "../fixtures/test";

test("User can log in and see the product page", {
  tag: ["@smoke", "@login"],
}, async ({ loginPage }) => {
  const username = process.env.SAUCEDEMO_USERNAME;
  const password = process.env.SAUCEDEMO_PASSWORD;

  if (username === undefined || password === undefined) {
    throw new Error("SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD must be set.");
  }

  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(loginPage.page).toHaveURL(/inventory\.html/);
  await expect(
    loginPage.page.locator('[data-test="inventory-container"]'),
  ).toBeVisible();
});

test("User cannot log in with invalid credentials", {
  tag: ["@regression", "@login"],
}, async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login("invalid_user", "invalid_password");

  await expect(loginPage.errorMessage).toContainText(
    "Username and password do not match any user in this service",
  );
});
