
const{test,expect}= require('@playwright/test')

test('Nested frmae',async({page})=>{

    await  page.goto("https://letcode.in/frame");
    const frame1= await page.frame({url:'https://letcode.in/frameui'})
     //const innerframe=  frame1.childFrames()[0];   // indexing
     const innerframe = frame1.childFrames().find(f => f.url().includes('innerframe'));
    await innerframe.locator("[name='email']").fill("Hrishi@gmail.com");
    await page.waitForTimeout(5000);
})
    


/*

// Another way - using FrameLocator

const { test, expect } = require('@playwright/test');

test('Nested frame with frameLocator', async ({ page }) => {
  await page.goto("https://letcode.in/frame");

  // outer frame
  const outerFrame = page.frameLocator("//iframe[@src='frameui']");

  // inner frame (from inside outer frame)
  const innerFrame = outerFrame.frameLocator("//iframe[@src='innerframe']");

  // interact with element inside inner frame
  await innerFrame.locator("[name='email']").fill("Hrishi@gmail.com");

  await page.waitForTimeout(5000);
});

*/

