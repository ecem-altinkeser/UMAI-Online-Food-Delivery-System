import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const updateUser = createAsyncThunk("user/update", async ({email, password, newPassword}) => {
    const token = localStorage.getItem("token");
    const response = await axios.put("http://localhost:8080/api/central-user/change-password", null, {
        params: {
            email,
            password,
            newPassword
        },
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
});

export { updateUser };