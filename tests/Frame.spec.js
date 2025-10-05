const{test,expect}=require('@playwright/test')
test('Handling frame',async({page})=>{
   await  page.goto("https://letcode.in/frame");

   // Total Frame in page
   const totalFrame=await page.frames();
   console.log("total fram in the page is"+totalFrame.length);

   // First Approach using Frame object ( Name or url,index)

   /*
 // const frameobject1= await page.frame({url:'https://letcode.in/frameui'})  // using url
 const frameobject1= await page.frame({name:'firstFr'}) // using name
 frameobject1.locator("[placeholder='Enter name']").fill("Hrishikesh")
 */

 // Approach-2 Using FrameLocator:- 
 //await page.frameLocator("#firstFr").locator("[placeholder='Enter name']").fill("Hrishikesh")
 // OR


 const inputbox=await page.frameLocator("#firstFr").locator("[placeholder='Enter name']")
 await inputbox.fill("Hrishikesh")
   await page.waitForTimeout(5000);

})