# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\playwright_specialLocators.spec.js >> @Regression Playwright Test Level timeout 
- Location: tests\UI\playwright_specialLocators.spec.js:26:1

# Error details

```
Error: locator.fill: Error: strict mode violation: locator('input[name=\'name\']') resolved to 2 elements:
    1) <input name="name" required="" type="text" minlength="2" class="form-control ng-untouched ng-pristine ng-invalid"/> aka locator('form input[name="name"]')
    2) <input name="name" type="text" class="ng-untouched ng-pristine ng-valid"/> aka getByRole('heading', { name: 'Two-way Data Binding example:' }).getByRole('textbox')

Call log:
  - waiting for locator('input[name=\'name\']')

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - navigation [ref=f1e5]:
    - link "ProtoCommerce" [ref=f1e6] [cursor=pointer]:
      - /url: "#"
    - list [ref=f1e7]:
      - listitem [ref=f1e8]:
        - link "Home" [ref=f1e9] [cursor=pointer]:
          - /url: /angularpractice
      - listitem [ref=f1e10]:
        - link "Shop" [ref=f1e11] [cursor=pointer]:
          - /url: /angularpractice/shop
  - generic [ref=f1e12]:
    - navigation [ref=f1e13]:
      - generic [ref=f1e14]:
        - link "ProtoCommerce Home" [ref=f1e15] [cursor=pointer]:
          - /url: "#"
        - list [ref=f1e17]:
          - listitem [ref=f1e18]:
            - generic [ref=f1e19] [cursor=pointer]:
              - text: Checkout ( 0 )
              - generic [ref=f1e20]: (current)
    - generic [ref=f1e22]:
      - generic [ref=f1e23]:
        - heading "Shop Name" [level=1] [ref=f1e24]
        - generic [ref=f1e25]:
          - link "Category 1" [ref=f1e26] [cursor=pointer]:
            - /url: "#"
          - link "Category 2" [ref=f1e27] [cursor=pointer]:
            - /url: "#"
          - link "Category 3" [ref=f1e28] [cursor=pointer]:
            - /url: "#"
      - generic [ref=f1e29]:
        - generic [ref=f1e30]:
          - list [ref=f1e31]:
            - listitem [ref=f1e32]
            - listitem [ref=f1e33]
            - listitem [ref=f1e34]
          - listbox [ref=f1e35]:
            - img "Third slide" [ref=f1e37]
          - button "Previous" [ref=f1e38] [cursor=pointer]
          - button "Next" [ref=f1e41] [cursor=pointer]
        - generic [ref=f1e44]:
          - generic [ref=f1e46]:
            - link [ref=f1e47] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e48]:
              - heading [level=4] [ref=f1e49]:
                - link "iphone X" [ref=f1e50] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e51]
              - paragraph [ref=f1e52]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e53]:
              - button "Add " [ref=f1e54] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e55]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e57]:
            - link [ref=f1e58] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e59]:
              - heading [level=4] [ref=f1e60]:
                - link "Samsung Note 8" [ref=f1e61] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e62]
              - paragraph [ref=f1e63]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e64]:
              - button "Add " [ref=f1e65] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e66]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e68]:
            - link [ref=f1e69] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e70]:
              - heading [level=4] [ref=f1e71]:
                - link "Nokia Edge" [ref=f1e72] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e73]
              - paragraph [ref=f1e74]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e75]:
              - button "Add " [ref=f1e76] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e77]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e79]:
            - link [ref=f1e80] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e81]:
              - heading [level=4] [ref=f1e82]:
                - link "Blackberry" [ref=f1e83] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e84]
              - paragraph [ref=f1e85]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e86]:
              - button "Add " [ref=f1e87] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e88]: 
              - text: ★ ★ ★ ★ ☆
    - contentinfo [ref=f1e89]:
      - paragraph [ref=f1e91]: Copyright © ProtoCommerce 2018
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test('Playwright Special Locators', async ({ browser }) => {
  4  |     console.log("FIRST TEST STARTED");
  5  |     const context = await browser.newContext({ headless: false });
  6  |     const page = await context.newPage();
  7  |     await page.goto("https://rahulshettyacademy.com/angularpractice/");
  8  |     //locators by  label - click , check box
  9  |     await page.getByLabel("Check me out if you Love IceCreams!").click();
  10 |     await page.getByLabel("Employed").check();
  11 |     await page.getByLabel("Gender").selectOption("Female");
  12 |     //special locators by place order - password, username
  13 |     //await page.getByPlaceholder("Name").fill("Yilma");
  14 |     //await page.getByPlaceholder("Email").fill("yilma.mek@gmail.com");
  15 |     await page.getByPlaceholder("Password").fill("Learn2026");
  16 | 
  17 |     //special locators by role - such as button 
  18 |     await page.getByRole("button", { name: 'Submit' }).click();
  19 |     await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
  20 | 
  21 |     //for the menu on the top of the page
  22 |     await page.getByRole("link", { name: 'Shop' }).click();//
  23 | 
  24 | });
  25 | 
  26 | test('@Regression Playwright Test Level timeout ', async ({ browser }) => {
  27 |     //timeout at test level
  28 |     console.log("SECOND TEST STARTED");
  29 |     const slowAssert = expect.configure({ timeout: 1000 }); // override timeout of config
  30 |     const context = await browser.newContext({ headless: false });
  31 |     const page = await context.newPage();
  32 |     await page.goto("https://rahulshettyacademy.com/angularpractice/");
  33 |     //locators by  label - click , check box
  34 |     await page.getByLabel("Check me out if you Love IceCreams!").click();
  35 |     await page.getByLabel("Employed").check();
  36 |     await page.getByLabel("Gender").selectOption("Female");
  37 |     //special locators by place order - password, username
  38 |     //await page.getByLabel("Name").fill("Yilma");
> 39 |     await page.locator("input[name='name']").fill("Yilma");
     |                                              ^ Error: locator.fill: Error: strict mode violation: locator('input[name=\'name\']') resolved to 2 elements:
  40 |     await page.getByPlaceholder("Email").fill("yilma.mek@gmail.com");
  41 |     await page.getByPlaceholder("Password").fill("Learn2026");
  42 | 
  43 |     //special locators by role - such as button 
  44 |     await page.getByRole("button", { name: 'Submit' }).click();
  45 |     await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
  46 |     // Asseration with overriding the config timeout if team asked approval to 9s
  47 |     await slowAssert(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
  48 |     //for the menu on the top of the page
  49 |     await page.getByRole("link", { name: 'Shop' }).click({ timeout: 15000 });// line level
  50 |     //using slow timeout asseration 
  51 |     await slowAssert(page.locator(".my-4")).toHaveText("Shop");
  52 | })
  53 | /*npx playwright test --UI , used as a test runner . It opens
  54 | runner and you can see what is going on for each steps of the code
  55 | 
  56 | */
```