const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { BeforeStep, AfterStep, Status } = require('@cucumber/cucumber');
const { LoginPage } = require('../../tests/PageObjects/LoginPage');
const { DashboardPage } = require('../../tests/PageObjects/DashboardPage');
const { CheckoutPlaceOrder } = require('../../tests/PageObjects/CheckoutPlaceOrder');
const { OrderHistory } = require('../../tests/PageObjects/OrderHistory');
const { chromium, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

//hooks
setDefaultTimeout(60 * 1000);
Before({tags:'@Regression'}, async function () {
    this.browser = await chromium.launch({ headless: true });
    const context = await this.browser.newContext();
    this.page = await context.newPage();

});
BeforeStep( function () {
    // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        await this.attach(await this.page.screenshot({ path:'screenshot1.png'}));
    }
});
After(async function () {
    await this.browser.close();

});

Given('a login to Ecommerce application with {string} and {string}', async function (username, password) {
    const loginPage = new LoginPage(this.page);
    await loginPage.goToUrl();
    await loginPage.validLogin(username, password);
});

When('Add {string} to Cart', async function (productName) {
    const dashboardPage = new DashboardPage(this.page);
    await dashboardPage.searchAddProduct(productName);
    await dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart with {string}', async function (productName, quantity) {
    const checkoutPlaceOrder = new CheckoutPlaceOrder(this.page);
    //checkout with item
    await checkoutPlaceOrder.cartpage(productName);
    await checkoutPlaceOrder.withItemCheckout();
});

When('Enter valid details and Place the Order', async function () {
    const checkoutPlaceOrder = new CheckoutPlaceOrder(this.page);
    await checkoutPlaceOrder.PaymentSubmitOrder();
    // console.log(checkoutPlaceOrder);
});

Then('Verify order is present in the OrderHistory', async function () {
    const orderHistory = new OrderHistory(this.page)
    await orderHistory.OrderTable();

});



Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {

    console.log("======Error Scenario======")
    const loginPage = new LoginPage(this.page);
    await loginPage.goToUrl();
    await loginPage.validLogin(username, password);
});

Then('Verify Error message is displayed', async function () {
    const message = "Incorrect email or password.";
    await expect(this.page.locator('#toast-container'))
        .toContainText(message);
    console.log(message);

});

