const{test,expect}= require('@playwright/test')

test('Perfroming Drag and Drop',async({page})=>{
    page.goto("https://jqueryui.com/droppable/");
    await page.waitForLoadState('networkidle')

   // Approach -1
   
    const frameobject1= page.frame({url:'https://jqueryui.com/resources/demos/droppable/default.html'});
    const toDrag=await frameobject1.locator("#draggable");
    const Dropable= await frameobject1.locator("#droppable")
    await toDrag.dragTo(Dropable);
   await  page.waitForTimeout(3000);

   

   // Approah-2 
   // Dragging Manually
/*
   await page.locator("#draggable").hover();
   await page.mouse.down();
   await page.locator("#droppable").hover();
   await page.mouse.up();
    */

   /*
   const frameElement = await page.waitForSelector('iframe.demo-frame');
   const frame = await frameElement.contentFrame();  // get frame context

await frame.locator("#draggable").hover();
await frame.mouse.down();
await frame.locator("#droppable").hover();
await frame.mouse.up();
   await  page.waitForTimeout(3000);
  */

})