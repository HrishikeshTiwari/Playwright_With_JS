const{test,expect}=require('@playwright/test')

test('Taking the screeshot for the visible part',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000);
    await page.screenshot({path:'screenshot/'+Date.now()+'-HomePage.png'})
    await page.waitForTimeout(3000);

});

test("taking the screenshot for full page",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000);
    await page.screenshot({path:'screenshot/'+Date.now()+'-FullPage.png',fullPage:true});
    await page.waitForTimeout(3000);
});

test.only("taking the screenshot for the specific element",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000);
   // await page.screenshot({path:'screenshot/'+Date.now()+'-FullPage.png',fullPage:true});
    await page.locator("//div[@class='titlewrapper']/h1").screenshot({path:'screenshot/'+Date.now()+'-element.png'});
    await page.waitForTimeout(3000);
});

