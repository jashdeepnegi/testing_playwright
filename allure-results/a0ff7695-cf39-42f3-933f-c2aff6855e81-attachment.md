# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: task1.spec.ts >> task 1
- Location: tests\task1.spec.ts:3:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.s-result-item').filter({ hasText: 'Galaxy M17' }).locator('[name="submit.addToCart"]')
    - waiting for navigation to finish...
    - navigated to "https://www.amazon.in/s/ref=nb_sb_noss?url=search-alias%3Daps&field-keywords=samsung"

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | test.only('task 1', async ({page}) => {
  4  |     await page.goto('https://www.amazon.in/');
  5  |     await page.locator('#twotabsearchtextbox').fill('samsung');
  6  |     // await page.locator('[id^="sac-suggestion-row-"]').nth(0).click();
  7  |     await page.keyboard.press('Enter');
  8  |     const product = page.locator('.s-result-item').filter({hasText: 'Galaxy M17'});
> 9  |     await product.locator('[name="submit.addToCart"]').click();
     |                                                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  10 |     await page.waitForTimeout(4000);
  11 | })
```