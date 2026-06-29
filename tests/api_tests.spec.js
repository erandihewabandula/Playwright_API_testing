import { test, expect, defineConfig } from '@playwright/test';



//A test to verify GET Request API  - Get only one record
//----------------------------------------------------
//Create a test with Parameter API Request Context = 'request'
test('API GET Request', async ({ request }) => {
    //Send the API GET request to run the API and store the response in a variable called 'response'

    //For a direct URL => 
    // const response = await request.get('https://api.restful-api.dev/objects/8');

    //When require API key header for direct HTTP calls via Playwright
    const response = await request.get('https://reqres.in/api/users/7');/*,
        {
            headers: {
                'x-api-key': 'reqres_49afccd052c247519cd684c4b46ffd43'
            }
        } <= This part now moved to the config.js file
    );*/

    //Assertion to verify the status code of the response is 200
    expect(response.status()).toBe(200);

    //Assertion to Check whether the response contains some particular text
    //Define a parameter called 'test1' and fetch texts of the response to that parameter.
    //Then verify a perticular text is appearing in the text of the response.

    const text1 = await response.text();
    expect(text1).toContain('Lawson');



    //write the response on the console
    console.log(await response.json());

});


//A test to verify POST Request API 
//----------------------------------
//Create a test with Parameter API Request Context = 'request'
test('API POST Request', async ({ request }) => {

    //For a direct URL => 
    /*const response = await request.post('https://api.restful-api.dev/objects', {

        "id": "8",
        "name": "Apple Watch Series 8",
        data: {
            "Strap Colour": "Elderberry X",
            "Case Size": "41mm",
        }

        */

    /*
data: {
  "name": "Apple MacBook Pro 16-1",
  "data": {
      "year": 2019,
      "price": 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB"
  }
}
  
*/


    //When require API key header for direct HTTP calls via Playwright
    const response = await request.post('https://reqres.in/api/users/7',
        {
            /* => header now in the config file
         headers: {
                 "x-api-key": "reqres_49afccd052c247519cd684c4b46ffd43"
             },<= This part now moved to the config.js file */
            data: {
                "email": "michael.lawson@reqres.in",
                "first_name": "Michael"

            }
        }

    );

    //Assertion to verify the status code of the response is 201
    expect(response.status()).toBe(201);


    //Assertion to Check whether the response contains some particular text
    //Define a parameter called 'test1' and fetch texts of the response to that parameter.
    //Then verify a perticular text is appearing in the text of the response.

    const text1 = await response.text();
    expect(text1).toContain('See example app');


    //write the response on the console
    console.log(await response.json());

});



//A test to verify GET Request API to get all records
//---------------------------------------------------
test('API GET All Request', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users?page=2');

    expect(response.status()).toBe(200);


    //write the response on the console
    console.log(await response.json());

});



//A test to verify PUT Request API 
//----------------------------------
//Create a test with Parameter API Request Context = 'request'
test('API PUT Request', async ({ request }) => {


    const response = await request.put('https://reqres.in/api/users/7',
        {
            data: {
                "name": "Erandi",
                "job": "QA"

            }
        }

    );

    //Assertion to verify the status code of the response is 201
    expect(response.status()).toBe(200);


    //Assertion to Check whether the response contains some particular text
    //Define a parameter called 'test1' and fetch texts of the response to that parameter.
    //Then verify a perticular text is appearing in the text of the response.

    const text1 = await response.text();
    expect(text1).toContain('QA');


    //write the response on the console
    console.log(await response.json());

});


//A test to verify DELETE Request API to get all records
//---------------------------------------------------
test('API DELETE Request', async ({ request }) => {
    const response = await request.delete('https://reqres.in/api/users/7');

    expect(response.status()).toBe(204);

});







