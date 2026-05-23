# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> verify login page
- Location: tests\Login.spec.ts:23:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://itmilanblr.co.in/varadi/
Call log:
  - navigating to "https://itmilanblr.co.in/varadi/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  1  | //Navigate to the application
  2  | //navigate to the login page
  3  | //enter valid credential and click on login button
  4  | //verify successfully login 
  5  | 
  6  | import { test, expect } from '@playwright/test';
  7  | import { LoginPage } from '../pages/Login';
  8  | import { TestConfig } from '../test.config';
  9  | 
  10 | 
  11 | let loginPage: LoginPage;
  12 | let testConfig: TestConfig;
  13 | 
  14 | // before each hook
  15 | test.beforeEach(async ({ page }) => {
  16 |     testConfig = new TestConfig();
> 17 |     await page.goto(testConfig.appUrl);
     |                ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://itmilanblr.co.in/varadi/
  18 | 
  19 |     loginPage = new LoginPage(page);
  20 | 
  21 | })
  22 | 
  23 | test("verify login page", async ({ page }) => {
  24 | 
  25 |     //verify valid credential login
  26 |     await loginPage.ispLoginpageExist();
  27 |     await loginPage.enterPhoneNumber(testConfig.phoneNumber);
  28 |     await loginPage.enterPassword(testConfig.password);
  29 |     await loginPage.clickLoginButton();
  30 |     await loginPage.verifyDashboard();
  31 | 
  32 | })
  33 | 
  34 | 
  35 | 
```