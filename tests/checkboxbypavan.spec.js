const{ test, expect } = require('@playwright/test');

test('handling of checkbox', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    // handling single checkbox 
//await page.locator('#monday').check();
//await expect(page.locator('#monday')).toBeChecked();
//await page.waitForTimeout(3000);

// handling multiple checkbox 
const checkboxlocators=["#monday", "#tuesday", "#thursday", "#saturday"];


for(const checkbox of checkboxlocators){
    await page.locator(checkbox).check();
}

await page.waitForTimeout(3000);

// unselect multiple checkbox
for (const checkbox of checkboxlocators){
    if(await page.locator(checkbox).isChecked()){
        await page.locator(checkbox).uncheck(); 
    }
}
await page.waitForTimeout(3000);

});