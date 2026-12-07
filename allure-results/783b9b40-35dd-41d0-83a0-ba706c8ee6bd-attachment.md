# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: amazon-task.setup.ts >> product flow
- Location: tests\amazon-task.setup.ts:3:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Add to cart' }).first()
    - locator resolved to <input type="submit" class="a-button-input" name="submit.addToCart" aria-label="Add to cart"/>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action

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
> 8  |   await page.getByRole("button", { name: "Add to cart" }).nth(0).click();
     |                                                                  ^ Error: locator.click: Target page, context or browser has been closed
  9  |   await page.waitForTimeout(10000);
  10 | //   await page.locator(".nav-cart").click();
  11 | //   await page.locator('input[value = "Delete")]').click();
  12 | 
  13 | });
  14 | 
```