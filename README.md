# 🎭 Playwright TypeScript Automation Guide & Learning Journey

Welcome to the **Playwright TypeScript Learning Project**! This project covers step-by-step learning of automated web testing using [Playwright](https://playwright.dev/) with TypeScript.

---

## 📌 1. Step-by-Step Learning Process & Project Structure

### 📁 Project Structure
```
Platwright_TS/
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions CI workflow for Playwright tests
├── screenshots/                 # Captured element, viewport, and full-page screenshots
│   ├── myntra-dropdown.png
│   ├── myntra-viewport.png
│   └── myntra-results-full.png
├── tests/
│   ├── AutoSuggestDemo.spec.ts  # Auto-searched / auto-suggest dropdown & screenshot handling
│   ├── demo.spec.ts             # Title verification, Playwright locators & login flow
│   ├── example.spec.ts          # Playwright starter tests & <select> dropdown practice
│   ├── ifreamHandel.spec.ts     # iFrame handling with frameLocator()
│   └── JSAlertsDemo.spec.ts     # JavaScript Alert, Confirm & Prompt dialog handling
├── playwright.config.ts         # Main Playwright configuration file
├── package.json                 # Project dependencies & scripts
└── README.md                    # Documentation & Learning Guide
```

### 🔍 What Was Added into This Project

#### 1. `tests/demo.spec.ts` — Basics, Locators & Login Flow
- **`demo-test-pagetitel-verification`:** Navigates to `https://eventhub.rahulshettyacademy.com/`, captures `page.title()`, logs it, and asserts with `expect(page).toHaveTitle(...)`.
- **`Demo-Locator-test`:** Practices `getByRole('heading', { name: 'Buttons' })`, `toBeVisible()`, `.textContent()`, `getByRole('button', ...)`, and `getByLabel('username').fill(...)`.
- **`Login-test`:** Automates login and logout on `https://practicetestautomation.com/practice-test-login/` using `getByRole('textbox', { name: 'Username' })`, `getByLabel('Password')`, and `getByRole('button', { name: 'Submit' })`.

#### 2. `tests/example.spec.ts` — Starter Tests & `<select>` Dropdown
- **`has title` & `get started link`:** Default Playwright starter checks on `https://playwright.dev/`.
- **`selection`:** Selects options in a `<select>` dropdown on `https://www.testmuai.com/selenium-playground/input-form-demo/` using `.selectOption('AF')` (by value) and `.selectOption({ label: 'India' })` (by visible text), then verifies with `.inputValue()` and `expect(...).toHaveValue('IN')`.

#### 3. `tests/JSAlertsDemo.spec.ts` — JavaScript Dialogs (`alert`, `confirm`, `prompt`)
- **`Handle Simple Alert`, `Handle Confirm Alert`, `Handle Prompt Alert`, `Handle More Alert`:** Registers `page.on('dialog', ...)` listeners before triggering buttons, inspects `dialog.message()`, and handles dialogs via `dialog.accept()`, `dialog.dismiss()`, or `dialog.accept('Arka Automation')`.

#### 4. `tests/ifreamHandel.spec.ts` — iFrame Handling
- **`iframe Handel`:** Navigates to `https://demoqa.com/frames` and targets elements inside `#frame1` and `#frame2` using `page.frameLocator(...)`.

#### 5. `tests/AutoSuggestDemo.spec.ts` — Auto-Searched / Auto-Suggest Dropdown (Latest)
- **Goal:** Type a partial query into a live search bar, wait for dynamic suggestions, iterate through results to click a matching option, verify navigation, and save screenshots.
- **Key Actions:**
  - `getByPlaceholder('Search for products, brands and more').pressSequentially('Adid', { delay: 100 })` — Simulates real typing character-by-character so the auto-suggest dropdown triggers reliably.
  - `expect(SuggationName.first()).toBeVisible()` — Waits until dynamic dropdown items render.
  - `.count()` & `.nth(i).textContent()` — Loops through suggestion items, logs each one, and clicks `'Adidas Shoes'`.
  - `dropdownBox.screenshot(...)` & `page.screenshot({ ..., fullPage: true })` — Captures element, viewport, and full-page screenshots into `screenshots/`.
  - `expect(page).toHaveURL(/adidas-shoes/i)` — Confirms navigation to the expected search results page.

---

## ⚡ 2. Core Features of Playwright

Playwright is a modern end-to-end automation framework built for modern web applications.

1. **Cross-Browser & Cross-Platform:** Run tests on Chromium (Chrome, Edge), Firefox, and WebKit (Safari) on Windows, macOS, and Linux.
2. **Auto-Waiting:** Playwright automatically waits for elements to be actionable (visible, enabled, stable) before performing actions (click, fill, etc.), eliminating flakiness without needing arbitrary sleep timeouts.
3. **Web-First Assertions:** Built-in async matchers (e.g., `toHaveTitle`, `toBeVisible`) automatically retry until conditions pass or time out.
4. **Browser Context Isolation:** Each test runs in an isolated browser context (similar to an incognito window), ensuring complete test independence with zero state leakage and super fast setup time.
5. **Powerful Tooling:** Includes **UI Mode**, **Playwright Inspector**, **Trace Viewer** (time-travel debugging with DOM snapshots), and **Codegen** (test generator).

---

## 🏗️ 3. Playwright Architecture

Unlike traditional automation frameworks like Selenium WebDriver, Playwright operates over a single, fast, bi-directional connection.

```
+-------------------------------------------------------------+
|                      Node.js Process                        |
|             (Playwright Test Runner + TS Code)              |
+-------------------------------------------------------------+
                              |
                              | Bi-directional WebSocket Protocol
                              | (Chrome DevTools Protocol / CDP-like)
                              v
+-------------------------------------------------------------+
|                      Browser Binary                         |
|            (Chromium / Firefox / WebKit Engine)             |
|                                                             |
|  +-----------------------+     +-------------------------+  |
|  | Browser Context 1     |     | Browser Context 2       |  |
|  |  └── Page / Tab 1     |     |  └── Page / Tab 2       |  |
|  +-----------------------+     +-------------------------+  |
+-------------------------------------------------------------+
```

### ⚔️ Playwright vs. Selenium Architecture
- **Selenium:** Uses HTTP JSON Wire Protocol / W3C WebDriver commands. Each user action makes a separate HTTP request-response roundtrip to a browser driver executable (`chromedriver.exe`), which introduces network latency and synchronization overhead.
- **Playwright:** Connects to browser binaries directly over a single **WebSocket** connection. Commands and browser events flow bi-directionally in real-time, enabling faster execution, true browser event listening, and reliable auto-waiting.

---

## ⚙️ 4. Understanding `playwright.config.ts`

The `playwright.config.ts` file is the central configuration file for your test suite. Here is a breakdown of key properties configured in this project:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Directory where test files are located
  testDir: './tests',

  // Disable running tests within a single file in parallel
  fullyParallel: false,

  // Fail build on CI if test.only was left in code
  forbidOnly: !!process.env.CI,

  // Retries failed tests on CI environments
  retries: process.env.CI ? 2 : 0,

  // Limit workers on CI; default uses available CPU cores locally
  workers: process.env.CI ? 1 : undefined,

  // Reporter format (HTML reporter generates an interactive HTML report)
  reporter: 'html',

  // Shared settings across all projects
  use: {
    // Record trace on first retry for debugging
    trace: 'on-first-retry',
  },

  // Configure projects for cross-browser testing
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
```

---

## 🚀 5. Useful Playwright Test Run Commands

Here are various commands to run your tests depending on your testing needs:

### 🔹 Basic Execution
- **Run all tests (Headless mode):**
  ```bash
  npx playwright test
  ```

- **Run tests in Headed mode (Visible browser window):**
  ```bash
  npx playwright test --headed
  ```

### 🔹 Targeted Execution
- **Run a specific test file:**
  ```bash
  npx playwright test tests/demo.spec.ts
  npx playwright test tests/AutoSuggestDemo.spec.ts
  ```

- **Run a specific test by title/grep pattern:**
  ```bash
  npx playwright test -g "Demo-Locator-test"
  ```

- **Run tests on a specific browser project (e.g., Chromium only):**
  ```bash
  npx playwright test --project=chromium
  ```

### 🔹 Interactive & Debugging Modes
- **Run tests in Interactive UI Mode (Visual Test Runner):**
  ```bash
  npx playwright test --ui
  ```

- **Run tests in Debug Mode (Opens Playwright Inspector):**
  ```bash
  npx playwright test --debug
  ```

### 🔹 Reports & Artifacts
- **View HTML Test Report:**
  ```bash
  npx playwright show-report
  ```

---

## 🧩 6. Understanding the `page` object

In your tests, you see `async ({ page }) => { ... }`. But what is `page`?

### 📺 The "Remote Control"
The `page` object represents a **single tab** in your browser. Think of it as your remote control. Everything you want to do on a website happens through this object:
- `page.goto()` $\rightarrow$ Navigate to a URL.
- `page.title()` $\rightarrow$ Get the page title.
- `page.getByRole().click()` $\rightarrow$ Find and click an element.

### 🎁 The "Fixture" Concept
You don't create the `page` object yourself. Playwright provides it automatically. This is called a **Fixture**. 
When a test starts, Playwright:
1. Opens the browser.
2. Creates an isolated context (like an Incognito window).
3. Opens a new tab (`page`).
4. Hands that `page` object to your test.

### 📦 Object Destructuring (`{ page }`)
The curly braces `{ page }` are a JavaScript feature called **Object Destructuring**. Playwright passes a large object containing many tools to the test. Instead of taking the whole object, `{ page }` tells JavaScript: *"Just give me the `page` property from that object."*

---

## 🎯 7. Today's Topic: Playwright Locators

Locators are the core building block of Playwright auto-testing. They represent a way to find element(s) on the page at any given moment.

### 🌟 Recommended User-Facing Locators

Playwright strongly recommends using user-visible / accessibility attributes:

| Locator Strategy | Method | Example Use Case |
| :--- | :--- | :--- |
| **Role** | `page.getByRole(role, { name })` | Locating buttons, headings, checkboxes, links (`getByRole('button', { name: 'Submit' })`) |
| **Label** | `page.getByLabel('label text')` | Locating form inputs linked to `<label>` elements (`getByLabel('username')`) |
| **Text** | `page.getByText('text')` | Locating elements containing specific text content |
| **Placeholder** | `page.getByPlaceholder('text')` | Locating input fields by placeholder text |
| **Test ID** | `page.getByTestId('id')` | Locating elements by explicit `data-testid` attribute |

---

### 💻 Code Example from Today (`tests/demo.spec.ts`)

```typescript
import { test, expect } from '@playwright/test';

test('Demo-Locator-test', async ({ page }) => {
  // Step 1: Navigate to the demo page
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

  // Step 2: Locate H3 heading by role and assert visibility
  const headingName = page.getByRole('heading', { name: 'Buttons' });
  await expect(headingName).toBeVisible();
  
  // Step 3: Extract and print text content
  const headingText = await headingName.textContent();
  console.log('The captured heading name is: ' + headingText);

  // Step 4: Click primary and toggle buttons using getByRole
  await page.getByRole('button', { name: 'Primary Action' }).click();
  await page.getByRole('button', { name: 'Toggle Button' }).click();

  // Step 5: Fill form input using getByLabel
  await page.getByLabel('username').fill('Arka Mondal');
});
```

---

### 💡 Key Takeaways & Best Practices
1. **Auto-Waiting:** You do not need `Thread.sleep()` or explicit driver wait commands before `.click()` or `.fill()`. Playwright waits for element readiness automatically.
2. **Web-First Assertions:** Always prefer `await expect(locator).toBeVisible()` over manual `if/else` assertions.
3. **Inspectors:** Use `await page.pause()` or `npx playwright test --debug` when fine-tuning locators.

---

## 🔎 8. Handling Auto-Searched (Auto-Suggest) Dropdowns (`tests/AutoSuggestDemo.spec.ts`)

Unlike standard `<select>` elements (where `selectOption()` works), auto-searched dropdowns render dynamic `<ul>` / `<li>` lists in response to keystroke events.

### 🛠️ Key Techniques Used

1. **Use `pressSequentially()` instead of `fill()`:**
   - `.fill()` sets the input value immediately in one step, which some search widgets ignore or debounce incorrectly.
   - `.pressSequentially('Adid', { delay: 100 })` types one character at a time with a small delay, triggering live suggestion requests just like a real user.
2. **Wait for Dynamic Options to Appear:**
   - Use `await expect(SuggationName.first()).toBeVisible()` before counting or looping over suggestions.
3. **Iterate & Select the Desired Option:**
   - Use `.count()` and `.nth(i).textContent()` to inspect each suggestion and `.click()` the matching item.
4. **Capture Visual Evidence with Screenshots:**
   - **Element screenshot:** `await dropdownBox.screenshot({ path: 'screenshots/myntra-dropdown.png' })`
   - **Viewport screenshot:** `await page.screenshot({ path: 'screenshots/myntra-viewport.png' })`
   - **Full-page screenshot:** `await page.screenshot({ path: 'screenshots/myntra-results-full.png', fullPage: true })`

### 💻 Code Example (`tests/AutoSuggestDemo.spec.ts`)

```typescript
import { test, expect } from '@playwright/test';

test.describe('AutoSuggest Practice', () => {
  test('Auto Suggation Handle', async ({ page }) => {
    await page.goto('https://www.myntra.com/');

    const searchInput = page.getByPlaceholder('Search for products, brands and more');
    await searchInput.pressSequentially('Adid', { delay: 100 });

    const SuggationName = page.locator("//ul[@class='desktop-group']//li");
    await expect(SuggationName.first()).toBeVisible();

    const dropdownBox = page.locator('div.desktop-autoSuggest');
    await dropdownBox.screenshot({ path: 'screenshots/myntra-dropdown.png' });

    const count = await SuggationName.count();
    for (let i = 0; i < count; i++) {
      const text = (await SuggationName.nth(i).textContent())?.trim();
      if (text === 'Adidas Shoes') {
        await SuggationName.nth(i).click();
        break;
      }
    }

    await expect(page).toHaveURL(/adidas-shoes/i);
  });
});
```
