import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const restaurantApi = createApi({
  reducerPath: "restaurants",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:8080/api/restaurant" }),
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