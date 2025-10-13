const{test,expect}= require('@playwright/test')
test(" Upload single file in the UI", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/upload");
    await page.waitForLoadState('networkidle');
    await page.waitForSelector("[id='file-upload']")
    await page.locator("[id='file-upload']").setInputFiles("C:/Users/HrishikeshTiwari/Downloads/GTC-ETL05-Execution Summary.xlsx")
    await page.waitForTimeout(3000);
    await page.locator("#file-submit").click();
   const sucessmsg= await page.locator("//h3[text()='File Uploaded!']").textContent()
   expect(await sucessmsg).toBe("File Uploaded!")
   //OR
   //await expect(page.locator("//h3[text()='File Uploaded!']")).toHaveText("File Uploaded!");

   // How to upload file.
   /*
   await page.locator("#file-upload").setInputFiles(
    [
     "path/to/file1.txt",
     "path/to/file2.txt"]
    );
*/

    await page.waitForTimeout(2000);
    // this is for going back in the previous page.
    await page.goBack();
    // To Remove the page.
    await page.locator("#file-upload").setInputFiles([]);
     await page.waitForTimeout(2000);
})