import {test, expect} from '@playwright/test';

test("Verify Wingify trail account", async ({page}) => {

    await page.goto('https://wingify.com/free-trial');

    await page.locator('//input[@data-qa="page-su-step1-v1-email"]').fill("abc@gmail.com")
    
    await page.locator('//input[@id="free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox"]').click();

    await page.locator('//input[@data-qa="free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox"]').click();

    await page.locator('button[data-qa="page-su-submit"]').first().click();


})