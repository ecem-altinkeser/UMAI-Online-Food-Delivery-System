import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const restaurantApi = createApi({
  reducerPath: "restaurants",
  baseQuery: fetchBaseQuery({ 
    baseUrl: "http://localhost:8080/api/restaurant",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
          headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    }  
  }),
  tagTypes: ["Restaurants"],
  endpoints: (builder) => ({
    getAllRestaurants: builder.query({
      query: () => "/all", // Adjust the endpoint if your backend uses a different one
      providesTags: ["Restaurants"],
    }),
    getRestaurantById: builder.query({
      query: (id) => `/all/${id}`, // Adjust the endpoint if your backend uses a different one
      providesTags: ["Restaurants"],
    }),
  }),
});

export const { useGetAllRestaurantsQuery, useGetRestaurantByIdQuery } = restaurantApi;