import { test, expect } from '@playwright/test';

test('Myntra product search with trace', async ({ page }) => {

    // Step 1: Open Myntra homepage
    await test.step('Open Myntra homepage', async () => {

        await page.goto('https://www.myntra.com/');

        await expect(page).toHaveURL(/myntra\.com/);

        // 1. Hover over the MEN header link
        const menTab = page.locator('div.desktop-navLink a[data-group="men"]');
        await expect(menTab).toBeVisible();
        await menTab.hover();

        // 2. Verify the MEN dropdown panel is visible
        const menMenu = page.locator('div.desktop-categoryContainer[data-group="men"]');
        await expect(menMenu).toBeVisible();
        // 3. Click the exact option inside the MEN panel
        await menMenu.locator('a.desktop-categoryLink', { hasText: /^Sweaters$/ }).click();

        // Verification: Confirm navigation to the Sweaters page
        await expect(page).toHaveURL(/men-sweaters/);



    });
});
