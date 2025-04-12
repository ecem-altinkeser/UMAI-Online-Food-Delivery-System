import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { removeUser, userReducer } from "./slices/userSlice";
import { customerApi } from "./apis/customerApi";
import { restaurantApi } from "./apis/restaurantApi";
import { menuItemApi } from "./apis/menuItemApi";

const store = configureStore({
    reducer: {
        user: userReducer,
        [customerApi.reducerPath] : customerApi.reducer,
        [restaurantApi.reducerPath]: restaurantApi.reducer,
        [menuItemApi.reducerPath]: menuItemApi.reducer,
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(customerApi.middleware).concat(restaurantApi.middleware)
        .concat(menuItemApi.middleware); }
});

setupListeners(store.dispatch);

export { store };
export * from "./thunks/fetchUser";
export * from "./thunks/registerUser";
export * from "./thunks/updateUser";
export { removeUser };
export { useUpdateUserMutation, useDeleteUserMutation } from "./apis/customerApi";
export { useGetAllRestaurantsQuery, useGetRestaurantByIdQuery } from "./apis/restaurantApi";
export { useGetMenuItemsByRestaurantIdQuery } from "./apis/menuItemApi";