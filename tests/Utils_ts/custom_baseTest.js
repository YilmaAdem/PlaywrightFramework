import { test as BaseTest } from '@playwright/test';
;
//passing the interface as object
export const customTest = BaseTest.extend({
    testDataForOrder: {
        "username": "yilma.mek@gmail.com",
        "password": "Learn2026",
        "productName": "ZARA COAT 3"
    }
});
