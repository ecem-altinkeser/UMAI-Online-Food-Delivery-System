import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const fetchUser = createAsyncThunk("user/fetch", async ({ email, password, role }) => {
    const response = await axios.post("http://localhost:8080/api/customer/login", {
            email,
            password,
            role
        }
    );
    return response.data;
});

export { fetchUser };