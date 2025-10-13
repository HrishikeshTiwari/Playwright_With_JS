const{test,expect,chromium}= require('@playwright/test')
test("Handling pages in the playwright",async()=>{

    const browser= await chromium.launch();
    const context= await browser.newContext();

   const page1= await context.newPage();
   const page2= await context.newPage();

   const allpages= context.pages();
   console.log("the total pages created "+allpages.length);

   await page1.goto("https://the-internet.herokuapp.com/upload");
   await expect(page1).toHaveTitle("The Internet");
   await page2.goto("https://testautomationpractice.blogspot.com/")
   await expect(page2).toHaveTitle("Automation Testing Practice");
   await page1.waitForTimeout(3000);

    
})

test.only("Handling multiple pages in the playwright",async()=>{

    const browser= await chromium.launch();
    const context= await browser.newContext();
   const page1= await context.newPage();
   
   const allpages= context.pages();
   console.log("the total pages created "+allpages.length);

   await page1.goto("https://www.geeksforgeeks.org/")
   await expect(page1).toHaveTitle("GeeksforGeeks | Your All-in-One Learning Portal");

   const pagePromise= context.waitForEvent('page')
   await page1.locator("//a[contains(text(),'Master DS & ML')]").click();
   const newpage=  await pagePromise
  await expect(newpage).toHaveTitle('Complete Machine Learning & Data Science - Live')
   await page1.waitForTimeout(3000);

   // performing Action on the new page

   await newpage.locator("//button[contains(text(),'Sign In')]").click();
   await newpage.waitForTimeout(3000);
   await browser.close();
})


// const pagePromise= context.waitForEvent('page')
//🔍 What this line does 
/*
This line tells Playwright to start listening for a 'page' event in the browser context —
that is, it’s waiting for a new tab or window to open.

But importantly:
👉 It doesn’t wait immediately.
Instead, it returns a promise that will resolve when a new page (tab/window) is created
*/