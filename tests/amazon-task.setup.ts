import { test, expect } from "@playwright/test";

test("product flow", async ({ page }) => {
  await page.goto("https://www.amazon.in/");
  // await page.locator(".nav-search-field").click();
  await page.getByPlaceholder("Search Amazon.in").fill("Samsung");
  await page.locator('#nav-search-submit-button').click();
  await page.getByRole("button", { name: "Add to cart" }).nth(0).click();
  await page.locator('#nav-cart').click();
//   await page.getByRole('link', {name: 'Delete'}).click();
await page.locator('[data-feature-id="item-delete-button"]').click();



});
