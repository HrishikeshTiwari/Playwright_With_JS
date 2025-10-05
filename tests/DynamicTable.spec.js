const { test, expect } = require('@playwright/test');

test("Handling dynamic table", async ({ page }) => {

  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.waitForLoadState('networkidle');

  const table = page.locator("#taskTable");

  // total number of rows and columns
  const columns = page.locator("thead tr#headers th");
  console.log("Total number of columns: " + await columns.count());

  const rows = page.locator("tbody#rows tr");
  console.log("Total number of rows: " + await rows.count());

  await expect(columns).toHaveCount(5);
  await expect(rows).toHaveCount(4);

  // ✅ Get row count once
  const rowCount = await rows.count();

  // ✅ Loop through each row
  for (let i = 0; i < rowCount; i++) {
    const currentRow = rows.nth(i);
    const cell = currentRow.locator("td");
    const cellCount = await cell.count();

    let rowData = '';
    for (let j = 0; j < cellCount; j++) {
      const cellText = (await cell.nth(j).textContent()).trim();
      rowData += cellText + " | ";
    }
    console.log(`Row ${i + 1}: ${rowData}`);
  }


  /*
  // ✅ Extract specific data (e.g., Speed for System row)
  const matchedRow = rows.filter({ hasText: 'System' });
  const speed = await matchedRow.locator('td').nth(3).textContent();

  console.log("Speed for 'System' row:", speed.trim());
   expect( await speed).toContain('0.80 MB/s');

   */


   // Approach-2 using loop for finding specific element

   for (let i = 0; i < rowCount; i++) {
    const currentRow = rows.nth(i);
    const rowText = await currentRow.textContent();

    // Check if this row contains the keyword "System"
    if (rowText.includes("System")) {
      console.log(`✅ Found matching row ${i + 1}: ${rowText.trim()}`);

      // Now extract the 4th column (index 3)
      const speed = (await currentRow.locator('td').nth(3).textContent()).trim();
      console.log("Speed value for 'System':", speed);

      await expect(speed).toContain("3.6 Mbps");

      break; // exit loop after finding first match
    }
  }

});
