const { test,expect} = require('@playwright/test');

test('handling of inputbox', async ({ page })=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
await expect(page.locator('#name')).toBeVisible();
await expect(page.locator('#name')).toBeEnabled();
await expect(page.locator('#name')).toBeEmpty();

    await page.locator('#name').fill('Jinesh');
await page.waitForTimeout(5000);







})