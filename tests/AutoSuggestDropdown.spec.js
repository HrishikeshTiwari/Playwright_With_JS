const{test,expect}= require('@playwright/test')
test('Handling the AutoSuggest drop down',async({page})=>{
   await  page.goto("https://www.redbus.in/");
   page.locator("//div[text()='From']").fill("Delhi");
   

})