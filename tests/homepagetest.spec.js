const {test,expext} = require('@playwright/test');

test('Homepage test',async({page})=>{
await page.goto('https://www.demoblaze.com/');
const pageTitle = await page.title();
console.log('page of title is:' + pageTitle);
await expect(page).toHaveTitle('STORE');

await expect(page).tohaveURL('https://www.demoblaze.com/');
await page.close();



})