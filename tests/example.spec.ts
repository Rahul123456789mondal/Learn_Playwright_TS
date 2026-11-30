import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('selection', async ({ page }) => {

  await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/');

  // Select Afghanistan first
  await page.locator('[name = country]').selectOption('AF');

  // Select India by label
  await page.locator('select[name="country"]').selectOption({
    label: 'India'
  });

  // 1. Get the value to print to the console
  const currentCountry = await page.locator('select[name="country"]').inputValue();
  console.log(`🚀 QA Log: The selected country value is: ${currentCountry}`);

  // 2. Assertion to verify the value is 'IN'
  await expect(page.locator('select[name="country"]')).toHaveValue('IN');

})
