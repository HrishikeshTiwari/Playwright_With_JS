const { test, expect } = require('@playwright/test');

test('handle input box', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // input box assertions
  await expect(page.locator("//input[@id='name']")).toBeVisible();
  await expect(page.locator("//input[@id='name']")).toBeEmpty();
  await expect(page.locator("//input[@id='name']")).toBeEditable();
  await expect(page.locator("//input[@id='name']")).toBeEnabled();

  // fill form fields
  await page.locator("//input[@id='name']").fill("Hrishikesh");
  await page.locator("//input[@id='email']").fill("Hrishikesh@gmail.com");
  await page.locator("//input[@id='phone']").fill("70017838183");
  await page.locator("//textarea[@id='textarea']").fill("Banglore");

  // radio button checks
  await page.locator("//input[@id='male']").check();
  await expect(page.locator("//input[@id='male']")).toBeChecked();
  await expect(page.locator("//input[@id='female']")).not.toBeChecked();

  await page.waitForTimeout(5000);
});
