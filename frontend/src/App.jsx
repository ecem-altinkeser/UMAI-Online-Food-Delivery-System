import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import Restaurant from "./pages/Restaurant";
import Cart from "./pages/Cart";
import Layout from "./components/Layout";
import Payment from "./pages/Payment";
import ChangePassword from "./pages/ChangePassword";

import RestaurantProfile from "./pages/RestaurantProfile";
import CourierProfile from "./pages/CourierProfile";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [favouriteRestaurants, setFavouriteRestaurants] = useState([]);
  const [cart, setCart] = useState([]); // Initialize cart state here

  const user = JSON.parse(localStorage.getItem("user"));
  console.log(user);
  const userRole = user?.role;

  const getDashboardRoute = () => {
    if (!isLoggedIn) return <Navigate to="/login" />;

    switch (userRole) {
      case "COURIER":
        return <Navigate to="/courier-profile" />;
      case "RESTAURANT":
        return <Navigate to="/restaurant-profile" />;
      case "CUSTOMER":
        return <Profile />;
      default:
        return <Navigate to="/" />;
    }
  };

  return (
    <Router>
      <Routes>
        <Route
          element={
            <Layout
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              favouriteRestaurants={favouriteRestaurants}
              setFavouriteRestaurants={setFavouriteRestaurants}
              cart={cart} // Pass cart and setCart here
              setCart={setCart} // Make setCart available to children
            />
          }
        >
          <Route
            path="/"
            element={
              !isLoggedIn ? (
                <Home />
              ) : userRole === "CUSTOMER" ? (
                <Home />
              ) : userRole === "COURIER" ? (
                <Navigate to="/courier-profile" replace />
              ) : userRole === "RESTAURANT" ? (
                <Navigate to="/restaurant-profile" replace />
              ) : (
                <Home />
              )
            }
          />
          <Route path="/profile" element={getDashboardRoute()} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
        </Route>

        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/change-password" element={<ChangePassword />} />

        <Route path="/courier-profile" element={<CourierProfile />} />
        <Route path="/restaurant-profile" element={<RestaurantProfile />} />

      </Routes>
    </Router>
  );
};

export default App;
