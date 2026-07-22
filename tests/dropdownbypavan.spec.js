const{test ,expect} = require('@playwright/test');

test('handling of dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    // multiple ways to select options from dropdown
    await page.locator('#country').selectOption({'label': 'India'}); //by label
await page.locator('#country').selectOption({'value': 'india'}); // by value 
    await page.locator('#country').selectOption('India');       // by visible text
    await page.locator('#country').selectOption({'Index': 1});   // by index
await page.waitForTimeout(3000);

//Assertion 
// check no of count in dropdown  Approach 1 
//const options = await page.locator('#country option')
//await expect(options).toHaveCount(10);
//await page.waitForTimeout(3000);

// check no of count in dropdown   Approach 2 
const options = await page.$$('#country option')
await expect(options.length).toBe(10);
await page.waitForTimeout(3000);











})