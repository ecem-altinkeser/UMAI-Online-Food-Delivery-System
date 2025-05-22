import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const customerApi = createApi({
  reducerPath: "customers",
  baseQuery: fetchBaseQuery({ 
    baseUrl: "http://localhost:8080/api/customer",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
          headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    }  
  }),
  tagTypes: ["Customers"],
  endpoints: (builder) => ({
    updateUser: builder.mutation({
      query: ({ id, data }) => ({
        url: "/update",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Customers"],
    }),

    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Customers"],
    }),
  }),
});

export const { useUpdateUserMutation, useDeleteUserMutation } = customerApi;