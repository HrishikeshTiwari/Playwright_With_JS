

const { test, expect } = require('@playwright/test');

// it will work as global time.
test.use({
  actionTimeout:20000 // set timeout of 20000 for all the action in test.
})

test.skip("Handle Date Picker", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.waitForLoadState('networkidle'); // Waits for the page to finish loading

  const year = "2024";
  const month = "November";
  const Date = "29";

  await page.click("#datepicker"); // opens calendar

  while (true) {
    const currentyear = await page.locator(".ui-datepicker-year").textContent();
    const currentMonth = await page.locator(".ui-datepicker-month").textContent();

    if (currentyear === year && currentMonth === month) {
      break;
    }
    //await page.locator("//span[text()='Next']").click(); // for Future Date
     await page.locator("//span[text()='Prev']").click({timeout:10000}); // For Past Date
  }

  /*
  // Dates Selection Using Loop
  const dates = await page.$$("[data-handler='selectDay']"); // this xpath should be common
  // xpath which should point out to 31 element that is all the date the month.
  for (const DT of dates) {
    if ((await DT.textContent()) === Date) {
      await DT.click();
      break;
    }
  }
*/

// without Looping Statement 

//await page.locator("//a[@class='ui-state-default'][text()='9']").click() // this is xpath for the 9 of the month but is hardcoded
await page.locator(`//a[@class='ui-state-default'][text()='${Date}']`).click();

  await page.waitForTimeout(5000);
});

test("Handle Date Picker (past and future)", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const year = "2023";     // target year
  const month = "August";  // target month
  const Date = "20";       // target day

  await page.click("#datepicker"); // open calendar

  // Array to convert month names to indices
  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  // Loop until the correct month and year are visible
  while (true) {
    const currentyear = await page.locator(".ui-datepicker-year").textContent();
    const currentMonth = await page.locator(".ui-datepicker-month").textContent();

    if (currentyear === year && currentMonth === month) {
      break; // desired month/year reached
    }

    const currentMonthIndex = monthNames.indexOf(currentMonth);
    const targetMonthIndex = monthNames.indexOf(month);

    if (
      parseInt(currentyear) > parseInt(year) || 
      (currentyear === year && currentMonthIndex > targetMonthIndex)
    ) {
      // Target date is in the past → click Prev
      await page.locator("//span[text()='Prev']").click();
    } else {
      // Target date is in the future → click Next
      await page.locator("//span[text()='Next']").click();
    }
  }

  // Select the day directly
  await page.locator(`//a[@class='ui-state-default'][text()='${Date}']`).click();

  await page.waitForTimeout(3000); // optional, just to see the result
});



