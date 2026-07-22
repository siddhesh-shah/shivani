//while using hard assertion if any assertion got fail so rest of the 
//code will not be executed , hard assertion fail means it will 
//terminate the code that means after assertion whatever code written 
//it will not execute 

const { test, expect} = require('@playwright/test');

test('handle all assertions' , async ({ page }) => {
await page .goto("https://demo.nopcommerce.com/login")
await expect.soft(page).toHaveURL("https://demo.nopcommerce.com/login")

await expect.soft(page).toHaveTitle('nopCommerce demo store. Login')

//const logoElement =await page.locator('.header-logo');
//await expect(logoElement).toBeVisible();

await expect.soft(page.locator('.header-logo')).toBeVisible();

//const searchstorebox = await page.locator('#small-searchterms')
//await expect(searchstorebox).toBeEnabled();

await expect.soft(page.locator('#small-searchterms')).toBeEnabled();

})