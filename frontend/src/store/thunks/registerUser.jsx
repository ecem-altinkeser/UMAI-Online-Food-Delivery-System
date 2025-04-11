import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const registerUser = createAsyncThunk("user/register", async (user) => {
    // if (user.role == "CUSTOMER") {
    //   const response = await axios.post("http://localhost:8080/api/customer/register", user);
    // } else if (user.role == "RESTAURANT") {
    //   const response = await axios.post("http://localhost:8080/api/restaurant/register", user);
    //    // Debugging line to check the URL
    //   url = "http://localhost:8080/api/restaurant/register"; // URL for restaurant registration
    // } else if (user.role == "COURIER") {
    //   const response = await axios.post("http://localhost:8080/api/couries/register", user); 
    // }
    
    const response = await axios.post("http://localhost:8080/api/central-user/register", user);
    
    return response.data;
});

export { registerUser };