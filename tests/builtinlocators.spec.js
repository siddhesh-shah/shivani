const{test, expect } = require('@playwright/test');
test('practice of built-in locator', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
    const logo = await page.getByAltText('company-branding');
    await expect(logo ).toBeVisible();
     
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    //await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { type: 'submit'}).click();

    //await page.getByText('Adrian0328190243 Auto0328190243').toBeVisible();

//here alway use this : main intention is how to capture the changing 
// name and how to locate the element by passing text value 
    const name =await page.locator("//p[@class='oxd-userdropdown-name']").textContent();
await expect(await page.getByText(name)).toBeVisible();

// use label tag when if you inspect anything and you find 
// label tag and in that if input tag is there then its well 
// and good use it by getbyLabel 
// <label>password <input type="password" /</label>
// await page.getByLabel('password').fill('admin123'); use like this 


})