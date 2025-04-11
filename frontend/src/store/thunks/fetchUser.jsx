import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const fetchUser = createAsyncThunk("user/fetch", async ({ email, password }) => {
    const response = await axios.post("http://localhost:8080/api/central-user/login", {
            email,
            password
        }
    );
    return response.data;
});

export { fetchUser };