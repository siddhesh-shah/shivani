const { test , expect } = require('@playwright/test');
test('Practice of locator methods', async ({ page }) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator('//*[@name="user-name"]').fill('standard_user')
await page.locator('#password').fill('secret_sauce')
await page.locator('#login-button').click()
await page.locator("text='Sauce Labs Backpack'").click()
//await page.locator('#add-to-cart').click()
await page.locator('data-test="add-to-cart"').click()
})



test('practice of locator methods with options', async ({ page}) => {
await page.goto("https://www.saucedemo.com/")
await page.locator(".form_group", {has : page.locator("#user-name")}).click();
await page.locator(".form_group", {has : page.locator("#user-name")}).press(standard_user);

await page.locator(".form_group", {hasNot : page.locator("#user-name")}).click();
await page.locator(".form_group", {hasNot : page.locator("#user-name")}).press(secret_sauce);

await page.locator('#login-button').click()


})