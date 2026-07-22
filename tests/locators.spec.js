/*const { test, expect } = require('@playwright/test')
 
test('locator', async ({ page })=>{
await page.goto("https://www.demoblaze.com/")
await page.getByRole('link', { name: 'Log in' }).click();
await page.getByRole('textbox',{name:'Username'}).fill('shivani')
await page.getByRole('textbox',{name:'Password:'}).fill('shivani@123')
await page.getByRole('button',{name:'Log in'}).click();
await expect(page).toHaveURL("https://www.demoblaze.com/")

})*/

// This above method is not woring for getByRole so i tried below 
// my usual method of finding locator 

const { test, expect } = require('@playwright/test');

test('locator', async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");

  await page.locator('#login2').click();

  await page.locator('#loginusername').fill('shivani');

  await page.locator('#loginpassword').fill('shivani@123');

  await page.locator('button[onclick="logIn()"]').click();
  
  
  // Verify we're on the home page
  await expect(page).toHaveURL("https://www.demoblaze.com/");
})

//The error is clear: strict mode violation - locator('.btn') found 7 elements with the class .btn, so Playwright doesn't know which one to click.

//You need to be more specific to target only the "Log in" button. Let me check the file and fix it:

//Read locators.spec.js, lines 1 to 35

//Perfect! I can see the issue. On line 27, locator('.btn') is too generic. You need to target the specific "Log in" button. Let me fix it:


 


