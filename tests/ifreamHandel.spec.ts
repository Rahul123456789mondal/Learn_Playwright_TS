import { test, expect } from '@playwright/test';

test.describe('iFrame Handel Practice', () => {

    test('iframe Handle', async ({ page }) => {
        await page.goto('https://demoqa.com/frames');

        const iframe1 = page.frameLocator('#frame1');
        const iframe1Text = await iframe1.locator('#sampleHeading').innerText();
        console.log('Frame1 inner text =', iframe1Text);

        const iframe2 = page.frameLocator('#frame2');
        await expect(iframe2.locator('#sampleHeading')).toHaveText(iframe1Text);
    });


});