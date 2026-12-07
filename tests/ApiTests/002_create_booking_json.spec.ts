/*
Test: Create Booking
Request Type: Post
Request Body: Static
*/

import {test,expect } from '@playwright/test'
import fs from 'fs';


const BASE_URL = "https://restful-booker.herokuapp.com";

test("Create booking with static data",async({request})=>{

    //Reading data from json

    const jsonFile = "testdata/post_request_body.json";
    const requestPayload =JSON.parse(fs.readFileSync(jsonFile,'utf-8'));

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