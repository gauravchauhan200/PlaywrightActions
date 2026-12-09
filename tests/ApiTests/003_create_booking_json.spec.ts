/*
Test: Create Booking
Request Type: Post
Request Body: Dynamic

Pre-requsites
----------------------
// Install faker-js library for generating dynamic data for this particular project
// npm install @faker-js/faker 
    
Install Luxon is a library for working with dates and times in javascript
    npm install luxon
------------------------------    
{
        "firstname": "Vincient",
        "lastname": "Brook",
        "totalprice": 1200,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "super bowls"
     }
*/

import {test,expect } from '@playwright/test'

import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

const BASE_URL = "https://restful-booker.herokuapp.com";

test("Create booking with static data",async({request})=>{

    const firstname =faker.person.firstName();
    const lastname = faker.person.lastName();
    const totalprice = faker.number.int({min:100,max:500});
    const depositpaid = faker.datatype.boolean();
    const checkinDate = DateTime.now().toFormat("yyyy-MM-dd");
    const checkoutDate = DateTime.now().plus({day:5}).toFormat("yyyy-MM-dd");

    const additionalneeds = "super bowls"

 const requestPayload =  {
    firstname: firstname,
    lastname: lastname,
    totalprice: totalprice,
    depositpaid: depositpaid,
    bookingdates: {
        checkin: checkinDate,
        checkout: checkoutDate
    },
    additionalneeds: additionalneeds
    };




    //Send the post request
    const response = await request.post(`${BASE_URL}/booking`,{data:requestPayload})
    const responseBody = await response.json();
    
    //Print the response
    console.log(responseBody);

    //validate status code/response

    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe("OK")

    //validating response body
    expect(responseBody).toHaveProperty("bookingid");
    expect(responseBody).toHaveProperty("booking");
    expect(responseBody.bookingid).toEqual(expect.any(Number))

    // Validate booking field

    const booking = await responseBody.booking;
 
    expect(booking).toMatchObject({
        firstname: requestPayload.firstname,
        lastname: requestPayload.lastname,
        totalprice: requestPayload.totalprice,
        depositpaid: requestPayload.depositpaid,
        
        additionalneeds: requestPayload.additionalneeds
     })

    //   expect(booking).toMatchObject(requestPayLoad)

    // validate bookingdates

    expect(booking.bookingdates).toMatchObject({
         checkin: requestPayload.bookingdates.checkin,
        checkout: requestPayload.bookingdates.checkout
    })

})


//bookingid: 306