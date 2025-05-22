import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const fetchUser = createAsyncThunk("user/fetch", async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post("http://localhost:8080/api/central-user/login", {
        email,
        password,
      });
      // Only set if response is successful and contains valid user data
      if (response.data) {
        localStorage.setItem("user", JSON.stringify(response.data));
        localStorage.setItem("token", response.data.token);
        console.log("token -> ", localStorage.getItem("token"));
      }
  
      return response.data;
    } catch (error) {
      // Optional: log or extract custom error message
      console.log("error", error);
      const message = error.response?.data || "Login failed.";
      return rejectWithValue(message); // Will be available in the rejected action
    }
  });  

export { fetchUser };