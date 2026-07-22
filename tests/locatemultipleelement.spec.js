const{ test, expect }= require('@playwright/test');

test('locating multiple webelements', async ({ page }) =>{
await page.goto("https://www.demoblaze.com/")

//this will return all the links on the page beacuse we specified anchor tag
const links= await page.$$('a');
//From all the links, we have to capture each and every link into a variable
//and from this link variable we have to extract the test value of link .

for (const link of links){
    const linktext = await link.textContent();
    console.log(linktext);
}

});

//both the tests passed you may reffer this than 
// vedio instead of using vedio absolute xpath  

//now we will capture products from homepage 
const{ test, expect}= require('@playwright/test');

test('locating multiple webelements', async ({ page }) =>{
await page.goto("https://www.demoblaze.com/")

const products = await page.$$('.card-title');
for(const product of products){
    const productname= await product.textContent();
    console.log(productname);
}

})