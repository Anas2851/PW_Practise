import {test, expect} from '@playwright/test';

test("Verify the login for wingify page", async ({page}) => {

    await page.goto("https://app.vwo.com/#/login");

    await page.locator('#login-username').fill("abc@gmail.com");
    
    await page.locator('#login-password').fill('123345');

    await page.locator("#js-login-btn").click();

    await page.waitForTimeout(3000);

    let error_msg = await page.locator('#js-notification-box-msg').textContent();



    let error_text = expect(error_msg).toContain("Your email, password, IP address or location did not match")

    let robot = await page.locator('#recaptcha-anchor').click();

    expect(robot).toContain("I'm not a robot");
    
    console.log("Test Passed");

    await page.pause();

});