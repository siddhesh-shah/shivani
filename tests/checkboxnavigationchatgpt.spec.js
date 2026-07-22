/*const{ test , expect }= require('@playwright/test');

test('checkbox navigation example ', async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/checkboxes");
  
  // Get checkboxes by CSS selector (nth-child because they don't have accessible names)
  const checkbox1 = page.locator('input[type="checkbox"]').nth(0);
  const checkbox2 = page.locator('input[type="checkbox"]').nth(1);
  
  // Check first checkbox
  await checkbox1.check();
  
  // Uncheck second checkbox
  await checkbox2.uncheck();
  
  // Assert first checkbox is checked
  await expect(checkbox1).toBeChecked();
});  */

const{ test, expect } = require('@playwright/test');

test('checkboxes navigation example', async({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/checkboxes");

    await page.locator('input[type="checkbox"]').nth(0).check();;
     await page.locator('input[type="checkbox"]').nth(1).uncheck();

    await expect(page.locator('input[type="checkbox"]').nth(0)).toBeChecked();

})


