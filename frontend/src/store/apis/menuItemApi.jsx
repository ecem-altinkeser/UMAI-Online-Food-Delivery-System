// src/store/menuItemApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const menuItemApi = createApi({
  reducerPath: 'menuItemApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'http://localhost:8080/api/menu-items',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
          headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    }
  }), // Adjust the base URL to your backend's endpoint
  tagTypes: ['MenuItems'],
  endpoints: (builder) => ({
    getMenuItemsByRestaurantId: builder.query({
      query: (restaurantId) => `/restaurant/${restaurantId}`, // Adjust the endpoint if needed
      providesTags: ['MenuItems'],
    }),
  }),
});

export const { useGetMenuItemsByRestaurantIdQuery } = menuItemApi;