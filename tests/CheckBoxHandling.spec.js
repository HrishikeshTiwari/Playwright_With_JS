const { test, expect } = require('@playwright/test');

test("Handle checkbox", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // check Tuesday checkbox
  await page.locator("#tuesday").check();

  // assertion using toBeTruthy()
  expect(await page.locator("#tuesday").isChecked()).toBeTruthy();

  // assertion using toBeFalse()
expect(await page.locator("#monday").isChecked()).toBeFalsy(); // or toBeFalse()

// Handling multiple checkboxes

const checkboxesLocator= [ "#monday",
                    "#tuesday",
                    "#friday"

                    ];

    for(const locator of checkboxesLocator ){  // to select multiple checkboxes
       await page.locator(locator).check({ force: true }); // force ensures selection
    }

 // wait for observation
  await page.waitForTimeout(3000);

     for(const locator of checkboxesLocator ){  // to unselect multiple checkboxes
       
        if(await page.locator(locator).isChecked()){
             await page.locator(locator).uncheck()

        }
       
       
    }


 await page.waitForTimeout(2000);
 
});


// Used { force: true } to handle checkboxes that may be hidden or overlapped.