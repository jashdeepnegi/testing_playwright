# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: amazon-task.setup.ts >> product flow
- Location: tests\amazon-task.setup.ts:3:5

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("product flow", async ({ page }) => {
  4  |   await page.goto("https://www.amazon.in/");
  5  |   await page.locator(".nav-search-field").click();
  6  |   await page.getByPlaceholder("Search Amazon.in").fill("Samsung");
  7  |   await page.locator('#nav-search-submit-button').click();
  8  |   await page.getByRole("button", { name: "Add to cart" }).nth(0).click();
> 9  |   await page.waitForTimeout(10000);
     |              ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  10 | //   await page.locator(".nav-cart").click();
  11 | //   await page.locator('input[value = "Delete")]').click();
  12 | 
  13 | });
  14 | 
```