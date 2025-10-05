const{test,expect}= require('@playwright/test')
test("dealing with the multi select option",async({page})=>{
   await  page.goto("https://testautomationpractice.blogspot.com/");

   // Select multiple option form multi select dropdown
   //await page.selectOption("#colors",['Red', 'Blue','Yellow'])

   // Assertion
   // 1. checking the number of items in dropdown
/*
   const options= await page.locator("#colors option");
   await expect(options).toHaveCount(7)
*/

 // checking the number of dropdown using js array

 const options= await page.$$("#colors option");
 //await expect(options.length)
 //console.log("the value in the dropdown is "+options.length)
 //expect (options.length).toBe(7)

 // Assertion 
 // presence of value in the dropdown

 const content= await page.locator("#colors").textContent();
 //await expect(content.includes("Blue")).toBeTruthy();
// await expect(content).toContain("Blue");
   await expect(content.includes("Black")).toBeFalsy();
   await page.waitForTimeout(3000);

})