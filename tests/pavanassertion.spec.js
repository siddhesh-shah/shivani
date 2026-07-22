
//1) expect(page).toHaveURL()   Page has URL
//2) expect(page).toHaveTitle()   Page has title
//3) expect(locator).toBeVisible()  Element is visible
//4) expect(locator).toBeEnabled()  Control is enabled
//5) expect(locator).toBeChecked()  Radio/Checkbox is checked
//6) expect(locator).toHaveAttribute() Element has attribute
//7) expect(locator).toHaveText()  Element matches text
//8) expect(locator).toContainText()  Element contains text
//9) expect(locator).toHaveValue(value) Input has a value
//10) expect(locator).toHaveCount()  List of elements has given length


/*const { test, expect} = require('@playwright/test');

test('handle all assertions' , async ({ page }) => {
await page .goto("https://demo.nopcommerce.com/login")
await expect(page).toHaveURL("https://demo.nopcommerce.com/login")

await expect(page).toHaveTitle('nopCommerce demo store. Login')

//const logoElement =await page.locator('.header-logo');
//await expect(logoElement).toBeVisible();

await expect(page.locator('.header-logo')).toBeVisible();

//const searchstorebox = await page.locator('#small-searchterms')
//await expect(searchstorebox).toBeEnabled();

await expect(page.locator('#small-searchterms')).toBeEnabled();

})*/
  const { test, expect} = require('@playwright/test');

test('handle all assertions' , async ({ page }) => {
await page .goto("https://demo.nopcommerce.com/register")
await expect(page).toHaveURL("https://demo.nopcommerce.com/register")   

//5) expect(locator).toBeChecked()  Radio/Checkbox is checked (radio Button)

const maleRadiobutton = await page.locator('#gender-male');
maleRadiobutton.click();
await expect(maleRadiobutton).toBeChecked();

//await page.locator('#gender-male').click();
//await expect(page.locator('#gender-male')).toBeChecked();

const regbutton = await page.locator('#register-button');
await expect(regbutton).toHaveAttribute('type','submit');

await expect(page.locator("div[class='page-title'] h1")).toHaveText('Register');

await expect(page.locator("div[class='page-title'] h1")).toContainText('Register');





    
    


})