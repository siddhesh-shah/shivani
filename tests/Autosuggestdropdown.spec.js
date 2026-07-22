const{ test, expect } = require('@playwright/test');

test('handling of autosuggest dropdown', async ({ page }) => {
    await page.goto('https://www.redbus.in/');

    await page.locator('.srcDestWrapper___fe1a27' ).fill('Delhi');;













})