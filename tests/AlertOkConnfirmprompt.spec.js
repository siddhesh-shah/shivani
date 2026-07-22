const{test, expect}=require('@playwright/test')
test('handling alerts by OK ', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dailog', async dialog =>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box')
        await dialog.accept();
    })
    await page.locator('#alertBtn').click();


const{test, expect}=require('@playwright/test')
test('handling alerts by confirm ', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
     page.on('dailog', async dialog =>{
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('I am a confirm box')
        await dialog.accept();   // close by using Ok button 
        //await dialog.dismiss();   // close by using cancel button
//here after clicking ok we get test ' you pressed ok '
//so to validate it we will use expect statement 
await expect(page.locator('#demo')).toHaveText('You pressed OK!');

    })
    await page.locator('#confirmBtn').click();



const{test, expect}=require('@playwright/test')
test('handling alerts by Prompt ', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dailog', async dialog =>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('please enter your name')
        expect(dialog.defaultvalue()).toContain('Harrypotter')

        await dialog.accept('john');

        //above process should be done before clicking on  button means we have
        //  to enable it before only and then do below 2 steps
    })
    await page.locator('#promptBtn').click();
await expect(page.locator('#demo')).toHaveText('Hello john! How are you today?')



    








})








