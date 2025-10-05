const{test,expect}= require('@playwright/test')

test.skip('Mouse Hover',async({page})=>{
    await page.goto("https://jqueryui.com/datepicker/")
    await page.waitForLoadState('networkidle');
   const element1= page.locator("//a[text()='Contribute']");
   const element2= page.locator("//a[text()='Style Guides']");
   element1.hover();
   element2.hover();
   await page.waitForTimeout(4000);

})
test.skip('Right Click',async({page})=>{
    await page.goto("https://jqueryui.com/datepicker/")
    await page.waitForLoadState('networkidle');
   const button= page.locator("//a[text()='Plugins']");
   button.click({button:'right'});
   button.click();   // by default button is left so we can skip button 
   await page.waitForTimeout(4000);


})


test('Double Click',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.waitForLoadState('networkidle');
    const button= page.locator("//button[text()='Copy Text']")
    await  button.dblclick();
   // await expect(page.locator("#field2")).toHaveValue("Hello World!")
   // Or 
   const inputfield=  await page.locator("#field2");
   await expect(inputfield).toHaveValue("Hello World!")
   

    // toHaveValue() method is used to check the value in the input field.
   // toHaveText() → Use for elements that display text content (<div>, <span>, <p>).
    // toHaveValue() → Use for input fields, textareas, select values.

  
   await page.waitForTimeout(4000);

})