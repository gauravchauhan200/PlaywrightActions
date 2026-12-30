import {test, expect } from "@playwright/test"
import fs from 'fs';

    // Utility function to read JSON data from file
    function readJson(filePath:string){
        return JSON.parse(fs.readFileSync(filePath,'utf-8'));
    }

    const BASE_URL = "https://restful-booker.herokuapp.com";

 test("Update Booking - Create, Get and Update a Booking Record",async({request})=>{

    //Step 1: create a new booking using POST request
    const createBookingData = readJson("./testdata/post_request_body.json");
    const createResponse = await request.post(`${BASE_URL}/booking`,{data:createBookingData});
    const createBooking = await createResponse.json();
    const bookingId = createBooking.bookingid  //  extracting bookingId from json response body  

    // Step 2: (optional): Get the created booking using GET request
    const getResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
    const bookingDetails = await getResponse.json();
    console.log("Booking details before update",bookingDetails);    

    // Create token - this is request for Put/patch/delete request
    const tokenData  = readJson("./testdata/token_request_body.json");  //username, password
    const tokenResponse = await request.post(`${BASE_URL}/auth`,{data: tokenData,});
   
   //validate status code/response
    expect(tokenResponse.status()).toBe(200);
    expect(tokenResponse.statusText()).toBe("OK")

    const tokenJson = await tokenResponse.json()
    const token = tokenJson.token
    console.log("Token generated:",token);

    // Step 3: Partial update the booking using PATCH request token with headers
    const partial_updateData = readJson("./testdata/patch_request_body.json");
    const partial_updateResponse = await request.patch(`${BASE_URL}/booking/${bookingId}`, 
        {
            headers:{
                "Content-Type": "application/json",
                "Cookie": `token=${token}`
            },
            data: partial_updateData
                
        }); 

        // validate status code/response
        expect(partial_updateResponse.status()).toBe(200)
        expect(partial_updateResponse.statusText()).toBe("OK") 

        const partial_updatedBooking = await partial_updateResponse.json();
        console.log("Partial update Booking successfully",partial_updatedBooking)
    

        // Step 4: Full Update the booking using PUT request with token in headers

        const updateData =  readJson("./testdata/put_request_body.json");

        const updateResponse = await request.put(`${BASE_URL}/booking/${bookingId}`,{
            headers:{
                "Content-Type": "application/json",
                "Cookie":`token=${token}`,
            },
            data:updateData,

        });

        //validate status code/response
        expect(updateResponse.status()).toBe(200)
        expect(updateResponse.statusText()).toBe("OK");

            const updateBooking = await updateResponse.json();
        console.log("Full update booking successfully",updateBooking);


        // Step 5: Delete booking

        const deleteResponse = await request.delete(`${BASE_URL}/booking/${bookingId}`,{
            headers:{
                "Content-Type": "application/json",
                "Cookie":`token=${token}`
            }

        })

        expect(deleteResponse.status()).toBe(201);
        expect(deleteResponse.statusText()).toBe("Created")


 }) 
 