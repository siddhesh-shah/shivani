const { test, expect } = require('@playwright/test')

test('handling of mousehover', async ({ page }) => {
    await page.goto('https://www.rahulshettyacademy.com/AutomationPractice/');
    
   const mousehover = await page.locator('#mousehover');
   await mousehover.hover();
   await page.locator("//a[normalize-space()='Top']").getByText('Top').click();
   await expect(page).toHaveURL('https://rahulshettyacademy.com/AutomationPractice/#top');
   await page.waitForTimeout(3000);
})