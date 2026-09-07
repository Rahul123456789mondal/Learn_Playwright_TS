import { test, expect } from '@playwright/test';

test('demo-test-pagetitel-verification', async ({ page }) => {
  // Step 1: Navigate to the specified URL
  await page.goto('https://eventhub.rahulshettyacademy.com/');

  // Step 2: Retrieve the title of the current page
  const pageTitle = await page.title();

  // Step 3: Print the page title to the console for verification
  console.log('The captured page title is: ' + pageTitle);

  // Step 4: Verify that the page title exactly matches the expected value
  await expect(page).toHaveTitle('EventHub — Discover & Book Events');

});

test('Demo-Locator-test', async ({ page }) => {
  //Step 1: Navigate to the specified URL
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

  // Take a valu form the H3 element
  await expect(page.getByRole('heading', { name: 'Buttons' })).toBeVisible();
  const headingName = page.getByRole('heading', { name: 'Buttons' });
  const headingText = await headingName.textContent();
  console.log('The captured heading name is: ' + headingText);

  // click on Primary button
  await page.getByRole('button', { name: 'Primary Action' }).click();
  await page.getByRole('button', { name: 'Toggle Button' }).click();

  // Input Into the Leavel 
  await page.getByLabel('username').fill('Arka Mondal');


});


test('Login-test', async ({ page }) => {

  // I need to test the login check 
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByLabel('Password').fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  // click on logout button
  await page.getByRole('link', { name: 'Log out' }).click();
})


