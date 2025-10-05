const{test,expect}= require('@playwright/test')
test.skip('Simple Alert. Alert with ok Button',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    

    // Enabling Alert handling  or we can say(Dialog window Handler)
     page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept();
    })
     await page.locator("[id='alertBtn']").click()
     await page.waitForTimeout(5000)

    })
    
     test.skip('Confirmation Alert alert with cancel or ok',async({page})=>{
         await page.goto('https://testautomationpractice.blogspot.com/');
          // Enabling Alert handling  or we can say(Dialog window Handler)
     page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept(); // close by using ok button
       // await dialog.dismiss() // close by using cancel button
     })
      await page.locator("#confirmBtn").click();
      await expect (page.locator("#demo")).toHaveText('You pressed OK!');
     await page.waitForTimeout(5000);
    
     
})

 test.only('prompt Alert alert with cancel or ok',async({page})=>{
         await page.goto('https://testautomationpractice.blogspot.com/');
          // Enabling Alert handling  or we can say(Dialog window Handler)
     page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain("Harry Potter")
        await dialog.accept("Hrishikesh"); // Entering the value in prompt
       // await dialog.dismiss() // close by using cancel button
     })
      await page.locator("#promptBtn").click();
      await expect (page.locator("#demo")).toHaveText('Hello Hrishikesh! How are you today?');
     await page.waitForTimeout(5000);
    
     
})

