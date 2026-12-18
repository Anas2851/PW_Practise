import {test, expect} from '@playwright/test';

test("Verify the Cura healthcare page", async({page}) => {

    await page.goto('https://katalon-demo-cura.herokuapp.com');

    await page.locator('//a[@id="btn-make-appointment"]').click();

    let username = page.locator('//input[@id="txt-username"]');
    await username.fill("John Doe");

    let password = page.locator('//input[@id="txt-password"]');
    await password.fill('ThisIsNotAPassword');

    await page.locator('//button[@id="btn-login"]').click();

    let appoinment = await page.locator('//div[contains(@class,"col-sm-12 text-center")]').textContent();

    expect(appoinment).toContain('Make Appointment');
    
    await page.locator('//select[@id="combo_facility"]').click();

    await page.locator('//option[text()="Hongkong CURA Healthcare Center"]').selectText;

    await page.locator('//input[@id="chk_hospotal_readmission"]').click();

    await page.locator('//input[@id="radio_program_medicaid"]').click();

    await page.locator('//input[@id="txt_visit_date"]').click();

    await page.locator('//textarea[@id="txt_comment"]').fill('I want a orthopadic appionment for monday');

    await page.locator('//button[@id="btn-book-appointment"]').click();

    await page.locator('//a[@id="menu-toggle"]').click();

    await page.locator('//a[text()="Logout"]').click();
    
    // await page.pause();

    console.log("Completed my first start to end framework with xpath locator commands");
});