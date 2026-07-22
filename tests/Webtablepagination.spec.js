const{test, expect}= require('@playwright/test');

test('handling of webtable pagination', async ({page})=>{
    await page.goto('https://www.rahulshettyacademy.com/AutomationPractice/');
await page.goto('https://testautomationpractice.blogspot.com/')
    const table = await page.locator
})