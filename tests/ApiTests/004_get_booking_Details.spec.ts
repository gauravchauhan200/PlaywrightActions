// https://restful-booker.herokuapp.com/booking/1

import { test, expect } from '@playwright/test'

const BASE_URL ="https://restful-booker.herokuapp.com";

test("Get Booking Details by ID = Path param",async({request})=>{

    const bookingId =1
    const response = await request.get(`${BASE_URL}/booking/${bookingId}`)  // https://restful-booker.herokuapp.com/booking/1
    const responseBody = await response.json()

    console.log(responseBody);

    // validate status code/response
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");

    // Optionally validate expected fields if knows

    expect (responseBody).toHaveProperty("firstname");
    expect (responseBody).toHaveProperty("lastname");
    
})

test("Get Booking Details by Name = Query params",async({request})=>{

     // https://restful-booker.herokuapp.com/booking?firstname=Jim&lastname=Brown
    
    const firstname ="Jim"
    const lastname = "Brown"
     
    const response = await request.get(`${BASE_URL}/booking`,
        {
            params:
            {
                firstname,
                lastname
            }
        }
    )  
    // https://restful-booker.herokuapp.com/booking?firstname=Jim&lastname=Brown
    
    
    const responseBody = await response.json()
    console.log(responseBody);

/*
[
  { bookingid: 1 },    { bookingid: 31 },   { bookingid: 66 },
  { bookingid: 68 },   { bookingid: 70 },   { bookingid: 96 },
  { bookingid: 109 },  { bookingid: 205 },  { bookingid: 293 },
  { bookingid: 385 },  { bookingid: 426 },  { bookingid: 430 },
  { bookingid: 432 },  { bookingid: 474 },  { bookingid: 562 },
]
*/


    // validate status code/response
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");

    // Verify booking id should be a number and should be greater than 0

    for(const item of responseBody)
    {
        expect(item).toHaveProperty("bookingid");
        expect(typeof item.bookingid).toBe("number");
        expect(item.bookingid).toBeGreaterThan(0);
    }


});