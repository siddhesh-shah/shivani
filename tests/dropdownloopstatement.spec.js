// sometime there is no select option avaliable in dropdown so at that time we use looping statement 



//from options read each and every option into this 
//variable one by one and then from that
// option we havwe to capture textcontent

const { test, expect } = require('@playwright/test');

test('handling of dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    const options = await page.$$('#country option')
    for(const option of options){
        let optiontext = await option.textContent();
        console.log(optiontext);
        if(optiontext.includes('India')){
            await page.selectOption('#country', {value: 'india'});
            break;
        }
    }
    await page.waitForTimeout(3000);
});