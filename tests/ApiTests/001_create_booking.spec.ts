/*
Test: Create Booking
Request Type: Post
Request Body: Static
*/

import {test,expect } from '@playwright/test'

const BASE_URL = "https://restful-booker.herokuapp.com";

test("Create booking with static data",async({request})=>{

   const requestPayLoad =  {
    firstname: "Vincient",
    lastname: "Brook",
    totalprice: 1200,
    depositpaid: true,
    bookingdates: {
        checkin: "2018-01-01",
        checkout: "2019-01-01"
    },
    additionalneeds: "super bowls"
    };

    //Send the post request
    const response = await request.post(`${BASE_URL}/booking`,{data:requestPayLoad})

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
        firstname: "Vincient",
        lastname: "Brook",
        totalprice: 1200,
        depositpaid: true,
        bookingdates: {
            checkin: "2018-01-01",
            checkout: "2019-01-01"
        },
        additionalneeds: "super bowls"
     })

    //   expect(booking).toMatchObject(requestPayLoad)

    // validate bookingdates

    expect(booking.bookingdates).toMatchObject({
         checkin: "2018-01-01",
        checkout: "2019-01-01"
    })

})


//bookingid: 306