const{test,expect}= require('@playwright/test')
test("Handling dropdown",async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");

   // multiple ways to select the option from the dropdown

  //await  page.locator("#country").selectOption("india");
 // await page.locator("#country").selectOption({label:'Canada'});
  await   page.locator("#country").selectOption({index:2});

 await page.waitForTimeout(1000);

  // Assertion 
  //await expect(page.locator("#country")).toHaveValue("canada");
  //await expect(page.locator("#country")).toHaveValue("india");
  //await expect(page.locator("#country")).toHaveValue("uk");

  // Assertion 
   //1. check the number of value in the dropdown. Aproach-1

  /*
  const options= await page.locator("#country option")
  await expect(options).toHaveCount(10)
*/

 //1. check the number of value in the dropdown. Aproach-2
 /*
 const option= await page.$$('#country option')
 // here $$ shows that the it will return array into the variable options.
 console.log("the number of option is"+option.length);
  */
 
 // Assertion
 // check the presence of value in the dropdown- Approach1

 /*
 const content= await page.locator("#country").textContent();  // textcontent will extract all the value  present in the drop down and returt to variable given.
 await expect(content.includes('India')).toBeTruthy();

 */

 // check the presence of value in the dropdown- Approach-2 using loop

 /*
 const options=await page.$$("#country option")
 var status=false;
 for(const option of options){
  const text =  (await option.textContent())?.trim();;   // extract inner text
  //console.log(text?.trim());  

  if(text.includes("France")){
    status=true;
    break;
  }
 }

 expect(status).toBeTruthy();

 */

 // when there is no select option in the drop down in that how select option from dropdown


 // Select option form dropdown using loop

 const textcontent=  await page.$$("#country option").textContent();
 for(const option of textcontent ){
  const text=  await (option.textContent())?.trim();
  if(text.includes(india)){
    await page.selectOption("#country text")
    break;
  }
 }


await page.waitForTimeout(2000);

});

// option → finds all <option> elements inside that <select>.