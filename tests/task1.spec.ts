import {test, expect} from '@playwright/test'

test.only('task 1', async ({page}) => {
    await page.goto('https://www.amazon.in/');
    await page.locator('#twotabsearchtextbox').fill('samsung');
    // await page.locator('[id^="sac-suggestion-row-"]').nth(0).click();
    await page.keyboard.press('Enter');
    const product = page.locator('.s-result-item').filter({hasText: 'Galaxy M17'});
    await product.locator('[name="submit.addToCart"]').click();
    await page.waitForTimeout(4000);
})