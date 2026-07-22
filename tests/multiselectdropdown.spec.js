//how to select multiselect options from multiselector dropdown

const { test, expect } = require('@playwright/test');

test('handling of multiselect dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

//select options from multiselect dropdown 
await page.selectOption('#colors' ,['red','white']); 

//Assertions 
//check number of options in dropdown 
const optionCount = await (page.locator('#colors option'))
await expect(optionCount).toHaveCount(4);
                  //   or 
//await expect(page.locator('#colors option')).toHaveCount(4);            




await page.waitForTimeout(3000);

//if you use .length then you have to use array opt 


});

//error is occuring  8 mins part   multiselect dropdown 