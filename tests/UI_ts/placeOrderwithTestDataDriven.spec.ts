import {test, expect} from "@playwright/test"

/*Json ->string->JS object */
import{ LoginPage } from '../PageObjects/LoginPage';
import { DashboardPage } from '../PageObjects/DashboardPage';
import {CheckoutPlaceOrder} from '../PageObjects/CheckoutPlaceOrder';
import {OrderHistory} from '../PageObjects/OrderHistory';
import {customTest} from '../Utils_ts/custom_baseTest';
//as custom test
test.describe.configure({mode:'parallel'});
customTest('@SmokeTest Page object - Let us shop', async ({ page,testDataForOrder }) => {
    // Design patterh -PO is for login 
    console.log("=========Test Data Driven Test=======");
    test.setTimeout(90000);
    // Login Page Object
    const loginPage = new LoginPage(page);
    await loginPage.goToUrl();
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
    
    // Dashboard Page Object
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.searchAddProduct(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    //Submit order and validate 
    const checkoutPlaceOrder = new CheckoutPlaceOrder(page);
    //checkout with item
    await checkoutPlaceOrder.cartpage();
    await checkoutPlaceOrder.withItemCheckout();
    //await checkoutPlaceOrder.dropdownlist();
    await checkoutPlaceOrder.PaymentSubmitOrder();

    //order history
    const orderHistory = new OrderHistory(page)
    await orderHistory.OrderTable();

})