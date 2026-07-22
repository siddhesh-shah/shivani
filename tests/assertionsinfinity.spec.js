const{ test, expect } = require('@playwright/test');

test('assertions with infinity', async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page.locator('#login-button')).toBeVisible;
    await expect(page.locator('#login-button')).toBeEnabled;
    await expect(page.locator('#login-button')).toBeDisabled;
await expect(page).toHaveURL('https://www.saucedemo.com/');
await expect(page).toHaveTitle('Swag Labs');



})