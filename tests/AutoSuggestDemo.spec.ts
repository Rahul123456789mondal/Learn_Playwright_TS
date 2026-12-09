import { test, expect } from '@playwright/test';

test.describe('AutoSuggest Practice', () => {

    test('Auto Suggation Handle', async ({ page }) => {
        await page.goto('https://www.myntra.com/');

        const searchInput = page.getByPlaceholder('Search for products, brands and more');
        await searchInput.pressSequentially('Adid', { delay: 100 });

        const SuggationName = page.locator("//ul[@class='desktop-group']//li");
        //const SuggationName = page.locator('ul.desktop-group li.desktop-suggestion');
        await expect(SuggationName.first()).toBeVisible();

        const dropdownBox = page.locator('div.desktop-autoSuggest');
        await dropdownBox.screenshot({ path: 'screenshots/myntra-dropdown.png' });

        await page.screenshot({ path: 'screenshots/myntra-viewport.png' });

        const count = await SuggationName.count();
        console.log(`Total suggestions found: ${count}`);

        for (let i = 0; i < count; i++) {
            const text = (await SuggationName.nth(i).textContent())?.trim();
            console.log(`${i + 1}: ${text}`);

            if (text === 'Adidas Shoes') {
                await SuggationName.nth(i).click();
                break;
            }
        }

        await expect(page).toHaveURL(/adidas-shoes/i);
        await page.screenshot({
            path: 'screenshots/myntra-results-full.png',
            fullPage: true,
        });

        await page.waitForTimeout(5000);

    });
});














