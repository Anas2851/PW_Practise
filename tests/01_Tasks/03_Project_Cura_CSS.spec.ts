import {test, expect} from '@playwright/test';

test("Verify Cura page with CSS", async ({page}) => {

    await page.goto('https://katalon-demo-cura.herokuapp.com');

    await page.locator('#btn-make-appointment').click();

    await page.locator('#txt-username').fill('John Doe');

    await page.locator('#txt-password').fill('ThisIsNotAPassword');

    await page.locator('#btn-login').click();

    let heading = await page.locator('div.col-sm-12.text-center').textContent();
    expect(heading).toContain("Make Appointment");

    await page.locator('#combo_facility').click();

    await page.locator('option[text()="Hongkong CURA Healthcare Center"]').selectOption;

    await page.locator('#chk_hospotal_readmission').click();
    await page.locator('#radio_program_medicare').click(); 
    await page.locator('#txt_visit_date').click();
    // await page.locator('div.datepicker-days').selectOption;
    await page.locator('#txt_comment').fill("I am visit Dr.Anas tomorrow, Thank You"); 

    await page.locator("#btn-book-appointment").click();
    await page.locator("#menu-toggle").click();

    await page.locator('a[href="authenticate.php?logout"]').click();

    console.log("Test passed");
    
});