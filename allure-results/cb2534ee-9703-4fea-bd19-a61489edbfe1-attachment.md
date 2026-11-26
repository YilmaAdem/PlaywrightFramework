# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\playwright_specialLocators.spec.js >> @Regression Playwright Test Level timeout 
- Location: tests\UI\playwright_specialLocators.spec.js:24:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByPlaceholder('Name')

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
            - img "First slide" [ref=f1e37]
            - img "Third slide" [ref=f1e39]
          - button "Previous" [ref=f1e40] [cursor=pointer]
          - button "Next" [ref=f1e43] [cursor=pointer]
        - generic [ref=f1e46]:
          - generic [ref=f1e48]:
            - link [ref=f1e49] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e50]:
              - heading [level=4] [ref=f1e51]:
                - link "iphone X" [ref=f1e52] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e53]
              - paragraph [ref=f1e54]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e55]:
              - button "Add " [ref=f1e56] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e57]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e59]:
            - link [ref=f1e60] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e61]:
              - heading [level=4] [ref=f1e62]:
                - link "Samsung Note 8" [ref=f1e63] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e64]
              - paragraph [ref=f1e65]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e66]:
              - button "Add " [ref=f1e67] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e68]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e70]:
            - link [ref=f1e71] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e72]:
              - heading [level=4] [ref=f1e73]:
                - link "Nokia Edge" [ref=f1e74] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e75]
              - paragraph [ref=f1e76]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e77]:
              - button "Add " [ref=f1e78] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e79]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e81]:
            - link [ref=f1e82] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e83]:
              - heading [level=4] [ref=f1e84]:
                - link "Blackberry" [ref=f1e85] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e86]
              - paragraph [ref=f1e87]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e88]:
              - button "Add " [ref=f1e89] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e90]: 
              - text: ★ ★ ★ ★ ☆
    - contentinfo [ref=f1e91]:
      - paragraph [ref=f1e93]: Copyright © ProtoCommerce 2018
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test');
  2  | 
  3  | test('Playwright Special Locators', async({browser})=>{
  4  |  const context = await browser.newContext({headless:false});
  5  |  const page = await context.newPage();
  6  |  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  7  |  //locators by  label - click , check box
  8  |  await page.getByLabel("Check me out if you Love IceCreams!").click();
  9  |  await page.getByLabel("Employed").check();
  10 |  await page.getByLabel("Gender").selectOption("Female");
  11 |  //special locators by place order - password, username
  12 |  //await page.getByPlaceholder("Name").fill("Yilma");
  13 |  //await page.getByPlaceholder("Email").fill("yilma.mek@gmail.com");
  14 |  await page.getByPlaceholder("Password").fill("Learn2026");
  15 | 
  16 |  //special locators by role - such as button 
  17 |  await page.getByRole("button", {name :'Submit'}).click();
  18 |  await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
  19 | 
  20 |  //for the menu on the top of the page
  21 |  await page.getByRole("link", {name :'Shop'}).click();//
  22 | 
  23 | });
  24 | test('@Regression Playwright Test Level timeout ', async({browser})=>{
  25 |     //timeout at test level
  26 |  const slowAssert = expect.configure({ timeout: 9000 }); // override timeout of config
  27 |  const context = await browser.newContext({headless:false});
  28 |  const page = await context.newPage();
  29 |  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  30 |  //locators by  label - click , check box
  31 |  await page.getByLabel("Check me out if you Love IceCreams!").click();
  32 |  await page.getByLabel("Employed").check();
  33 |  await page.getByLabel("Gender").selectOption("Female");
  34 |  //special locators by place order - password, username
> 35 |  await page.getByPlaceholder("Name").fill("Yilma");
     |                                      ^ Error: locator.fill: Target page, context or browser has been closed
  36 |  await page.getByPlaceholder("Email").fill("yilma.mek@gmail.com");
  37 |  await page.getByPlaceholder("Password").fill("Learn2026");
  38 | 
  39 |  //special locators by role - such as button 
  40 |  await page.getByRole("button", {name :'Submit'}).click();
  41 |  await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
  42 |  // Asseration with overriding the config timeout if team asked approval to 9s
  43 |  await slowAssert(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
  44 |  //for the menu on the top of the page
  45 |  await page.getByRole("link", {name :'Shop'}).click({timeout:15000});// line level
  46 |  //using slow timeout asseration 
  47 |  await slowAssert(page.locator(".my-4")).toHaveText("Shop");
  48 | })
  49 | /*npx playwright test --UI , used as a test runner . It opens
  50 | runner and you can see what is going on for each steps of the code
  51 | 
  52 | */
```