import {test as BaseTest} from '@playwright/test';
// interface - contract
interface TestDataForOrder{
username:string;
password:string;
productName:string;

};
//passing the interface as object
export const customTest = BaseTest.extend<{testDataForOrder:TestDataForOrder}>({

testDataForOrder:{
    "username": "yilma.mek@gmail.com",
    "password": "Learn2026",
    "productName": "ZARA COAT 3"
}
}
)