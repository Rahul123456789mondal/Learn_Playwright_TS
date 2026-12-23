import { test, expect } from '@playwright/test';

test.describe('Date Picker Practice', () => {

    test('Date Picker with traceview', async ({ page }) => {

        await page.goto('https://demoqa.com/date-picker');
        const datePicker = page.locator("#datePickerMonthYearInput");
        await expect(datePicker).toBeVisible();
        await datePicker.fill('02/12/2027');
        await datePicker.press('Enter');
        await expect(datePicker).toHaveValue('02/12/2027');


        const datePicker2 = page.locator("#dateAndTimePickerInput");
        await expect(datePicker).toBeVisible();
        await datePicker2.click();

        // 1. Select Month (custom div dropdown)
        await page.locator('.react-datepicker__month-read-view').click();
        await page.locator('.react-datepicker__month-option', { hasText: 'November' }).click();

        // 2. Select Year (custom div dropdown)

        await page.locator('.react-datepicker__year-read-view').click();

        const targetYear = page.locator('.react-datepicker__year-option', { hasText: '1995' });
        const prevYearBtn = page.locator('.react-datepicker__navigation--years-previous');

        while ((await targetYear.count()) === 0) {
            await prevYearBtn.click();
        }
        await targetYear.click();




    });

});