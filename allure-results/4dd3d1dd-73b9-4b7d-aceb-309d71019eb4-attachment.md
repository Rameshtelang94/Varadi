# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> verify login page
- Location: tests\Login.spec.ts:23:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Dashboard', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Dashboard', { exact: true })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - heading "Login into your account" [level=4] [ref=e6]
      - generic [ref=e7]:
        - generic [ref=e9]:
          - generic "Email or Phone" [ref=e11]: "* Email or Phone"
          - generic [ref=e15]:
            - textbox "* Email or Phone" [ref=e16]:
              - /placeholder: Enter Email or Phone Number
              - text: "7353465695"
            - img "mail" [ref=e19]:
              - img [ref=e20]
        - generic [ref=e23]:
          - generic "Password" [ref=e25]: "* Password"
          - generic [ref=e29]:
            - textbox "* Password" [ref=e30]:
              - /placeholder: Enter your Password
              - text: Ramesh@7353
            - img "lock" [ref=e33]:
              - img [ref=e34]
        - button "Forgot password?" [ref=e37] [cursor=pointer]:
          - generic [ref=e38]: Forgot password?
        - button "Login now" [active] [ref=e44] [cursor=pointer]:
          - generic [ref=e45]: Login now
    - img "Login Illustration" [ref=e47]
  - button "question-circle" [ref=e48] [cursor=pointer]:
    - img "question-circle" [ref=e52]:
      - img [ref=e53]
```

# Test source

```ts
  1  | import { Page, expect, Locator } from '@playwright/test';
  2  | 
  3  | export class LoginPage {
  4  | 
  5  |     private readonly page: Page;
  6  | 
  7  |     //locators
  8  | 
  9  |     private PhoneNumber: Locator;
  10 |     private Password: Locator;
  11 |     private LoginButton: Locator;
  12 |     private Dashboard: Locator;
  13 |     private ErrorMessage: Locator;
  14 | 
  15 |     // Constructors
  16 |     constructor(page: Page) {
  17 |         this.page = page;
  18 |         this.PhoneNumber = page.getByRole('textbox', { name: '* Email or Phone' });
  19 |         this.Password = page.getByRole('textbox', { name: '* Password' });
  20 |         this.LoginButton = page.getByRole('button', { name: 'Login now' });
  21 |         this.Dashboard = page.getByText('Dashboard', { exact: true });
  22 |         this.ErrorMessage = page.locator('.toast, .alert, [role="alert"], .notification, .error-message, .ant-message-notice-content').first();
  23 |     }
  24 |     //action methods 
  25 |     async ispLoginpageExist() {
  26 |         await expect(this.page).toHaveURL("https://itmilanblr.co.in/varadi/");
  27 |         return true;
  28 | 
  29 | 
  30 |     }
  31 |     async enterPhoneNumber(phoneNumber: string) {
  32 |         await this.PhoneNumber.fill(phoneNumber);
  33 |     }
  34 | 
  35 |     async enterPassword(password: string) {
  36 |         await this.Password.fill(password);
  37 | 
  38 |     }
  39 |     async clickLoginButton() {
  40 |         await this.LoginButton.click();
  41 | 
  42 |     }
  43 |     async verifyDashboard() {
> 44 |         await expect(this.Dashboard).toBeVisible();
     |                                      ^ Error: expect(locator).toBeVisible() failed
  45 |     }
  46 |     async verifyLoginError() {
  47 |         await expect(this.ErrorMessage).toBeVisible();
  48 |     }
  49 | 
  50 | 
  51 | }
  52 | 
```