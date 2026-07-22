const{ test, expect } = require('@playwright/test');

/*test('getByRole example', async ({ page }) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.getByRole('textbox',{ name: 'Username'}).fill('student');
    await page.getByRole('textbox',{name:'Password'}).fill('Password123')
    await page.getByRole('button',{name:'submit'}).click();
    //await page.getByRole('heading',{name:'Logged In Successfully'}).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Logged In Successfully' }))
    .toBeVisible();

})*/
test('Login using getByRole', async ({ page }) => {

  // Step 1: Navigate
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Step 2: Enter Username
  await page.getByRole('textbox', { name: 'Username' }).fill('student');

  // Step 3: Enter Password
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');

  // Step 4: Click Login button
  await page.getByRole('button', { name: 'Submit' }).click();

  // Step 5: Validate success
  await expect(page.getByRole('heading', { name: 'Logged In Successfully' }))
    .toBeVisible();

});
    // error is coming while executing dont know how
    







