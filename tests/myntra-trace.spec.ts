
import { test, expect } from '@playwright/test';

test('Myntra product search with trace', async ({ page }) => {

  // Step 1: Open Myntra homepage
  await test.step('Open Myntra homepage', async () => {

    await page.goto('/');

    await expect(page).toHaveURL(/myntra\.com/);

  });

  // Step 2: Verify search box
  const searchBox = page.getByPlaceholder(
    'Search for products, brands and more'
  );

  await test.step('Verify search box', async () => {

    await expect(searchBox).toBeVisible();

  });

  // Step 3: Search for Men's Shirts
  await test.step('Search for mens shirts', async () => {

    await searchBox.fill('men shirts');

    await searchBox.press('Enter');

  });

  // Step 4: Verify search navigation
  await test.step('Verify search navigation', async () => {

    await expect(page).not.toHaveURL(/myntra\.com\/?$/);

    console.log('Current URL:', page.url());

  });

});

test('Admin and Customer interaction', async ({ browser }) => {
  const adminContext = await browser.newContext();
  const userContext = await browser.newContext();

  const adminPage = await adminContext.newPage();
  const userPage = await userContext.newPage();

  // Both sessions are completely isolated (no shared cookies/storage)
  await adminPage.goto('https://example.com/admin');
  await userPage.goto('https://example.com/shop');

  await adminContext.close();
  await userContext.close();
});
