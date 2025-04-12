import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const fetchUser = createAsyncThunk("user/fetch", async ({ email, password }) => {
    const response = await axios.post("http://localhost:8080/api/central-user/login", {
            email,
            password
        }
    );
    localStorage.setItem("user", JSON.stringify(response.data));
    console.log(localStorage.getItem("user"));
    return response.data;
});

export { fetchUser };