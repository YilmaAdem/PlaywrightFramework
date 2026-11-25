Feature: Ecommerce Application 
		@Regression
		Scenario Outline: Order creation in Ecommerce site
		Given a login to Ecommerce application with "<username>" and "<password>"
		When Add "ADIDAS ORIGINAL" to Cart
		Then Verify "ADIDAS ORIGINAL" is displayed in the Cart with "quantity"
		When Enter valid details and Place the Order
		Then Verify order is present in the OrderHistory

		 Examples:
          | username    	  | 	password  |
          | yilma.mek@gmail.com | Learn2026   |

		@Validation
		Scenario Outline: Negative Scenario
		Given a login to Ecommerce2 application with "<username>" and "<password>"
		Then Verify Error message is displayed

		 Examples:
          | username    	  | 	password  |
          | ans788888w@gmail.com | Learnfalse@830$3mK3   |
       