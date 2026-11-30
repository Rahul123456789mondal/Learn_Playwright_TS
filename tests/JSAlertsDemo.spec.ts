import { test, expect } from '@playwright/test';

test.describe('JS Alerts Practice', () => {

    test('Handle Simple Alert', async ({ page }) => {
        // 1. Setup the Listener FIRST (Before the action that triggers the alert)
        // In Playwright, dialogs are handled via listeners because they are not part of the HTML DOM.
        page.on('dialog', async dialog => {
            console.log(`🚀 Alert Message: ${dialog.message()}`);
            await dialog.accept(); // Clicks "OK"
        });

        await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/');

        // 2. Trigger the alert
        //await page.getByText('JavaScript Alerts').getByRole('button', { name: 'Simple Alert' }).click();

        const alertSection = page
            .locator('p')
            .filter({ hasText: 'JavaScript Alerts' });

        await alertSection
            .getByRole('button', { name: 'Click Me' })
            .click();

    });

    test('Handle Confirm Alert', async ({ page }) => {
        page.on('dialog', async dialog => {
            console.log(`🚀 Confirm Message: ${dialog.message()}`);
            await dialog.dismiss(); // Clicks "Cancel"
        });

        await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/');
        await page.locator("//p[text()='Confirm box:']/button").click();
    });

    test('Handle Prompt Alert', async ({ page }) => {
        page.on('dialog', async dialog => {
            console.log(`🚀 Prompt Message: ${dialog.message()}`);
            await dialog.accept('Arka Automation'); // Inputs text and clicks "OK"
        });

        await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/');
        await page.locator("//p[text()='Confirm box:']/button").click();
    });


    test('Handle More Alert', async ({ page }) => {

        page.on('dialog', async dialog => {
            console.log(`🚀 Alert Message: ${dialog.message()}`);
            await dialog.accept(); // Clicks "OK"
        });

        await page.goto('https://demoqa.com/alerts');
        await page.locator("//button[@id='alertButton']").click();

    })

});
