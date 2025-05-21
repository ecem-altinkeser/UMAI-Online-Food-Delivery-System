// src/App.jsx
import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import Restaurant from "./pages/Restaurant";
import Cart from "./pages/Cart";
import Layout from "./components/Layout";
import Payment from "./pages/Payment";
import ChangePassword from "./pages/ChangePassword";
import RestaurantProfile from "./pages/RestaurantProfile";
import CustomerProfile from "./pages/CustomerProfile";
import AdminPage from "./pages/AdminPage";
import ResetPassword from "./pages/ResetPassword";
import Success from "./pages/Success";
import RestaurantAccount from "./pages/RestaurantAccount";

// courier pages & dashboard
import CourierDashboard from "./pages/CourierDashboard";
import CourierOrders from "./pages/CourierOrders";
import CourierProfile from "./pages/CourierProfile";
import CourierTips from "./pages/CourierTips";
import CourierPreviousOrders from "./pages/CourierPreviousOrders";

// ← ADDED: Restaurant Dashboard imports
import RestaurantDashboard from "./pages/RestaurantDashboard";
import RestaurantOrders from "./pages/RestaurantOrders";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [favouriteRestaurants, setFavouriteRestaurants] = useState([]);
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const user = JSON.parse(localStorage.getItem("user"));
  const userRole = user?.role;

  const redirectDashboard = () => {
    if (!isLoggedIn) return <Navigate to="/login" replace />;
    if (userRole === "COURIER")
      return <Navigate to="/courier/orders" replace />;
    if (userRole === "RESTAURANT")
      return <Navigate to="/restaurant/profile" replace />;
    if (userRole === "CUSTOMER") return <Navigate to="/profile" replace />;
    if (userRole === "ADMIN") return <Navigate to="/admin-profile" replace />;
    return <Navigate to="/" replace />;
  };

  return (
    <Router>
      <Routes>
        {/* Layout wrapper */}
        <Route
          path="/"
          element={
            <Layout
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              favouriteRestaurants={favouriteRestaurants}
              setFavouriteRestaurants={setFavouriteRestaurants}
              cart={cart}
              setCart={setCart}
            />
          }
        >
          {/* Index/Home */}
          <Route index element={<Home />} />

          {/* Customer profile (only renders the form) */}
          <Route
            path="profile"
            element={
              isLoggedIn && userRole === "CUSTOMER" ? (
                <CustomerProfile setIsLoggedIn={setIsLoggedIn} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Other public routes */}
          <Route path="restaurant/:id" element={<Restaurant />} />
          <Route path="cart" element={<Cart />} />
          <Route path="payment-process" element={<Payment />} />
          <Route path="success" element={<Success />} />

          {/* Courier routes nested */}
          <Route
            path="courier"
            element={<CourierDashboard setIsLoggedIn={setIsLoggedIn} />}
          >
            <Route index element={<Navigate to="orders" replace />} />
            <Route path="orders" element={<CourierOrders />} />
            <Route path="tips" element={<CourierTips />} />
            <Route
              path="profile"
              element={<CourierProfile setIsLoggedIn={setIsLoggedIn} />}
            />
            <Route path="previous" element={<CourierPreviousOrders />} />
          </Route>

          {/* ← UPDATED: Restaurant Dashboard & Admin profile */}
          <Route path="restaurant" element={<RestaurantDashboard />}>
            <Route index element={<Navigate to="profile" replace />} />
            <Route path="profile" element={<RestaurantProfile />} />
            <Route path="orders" element={<RestaurantOrders />} />
            <Route path="account" element={<RestaurantAccount />} />
          </Route>
          <Route path="admin-profile" element={<AdminPage />} />
        </Route>

        {/* Auth & utility */}
        <Route path="login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="change-password" element={<ChangePassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        {/* Redirect old courier-profile */}
        <Route
          path="courier-profile"
          element={<Navigate to="/courier/profile" replace />}
        />
        {/* Fallbacks for legacy paths */}
        <Route
          path="restaurant-profile"
          element={<Navigate to="/restaurant/profile" replace />}
        />
        <Route
          path="admin-profile"
          element={<Navigate to="/admin-profile" replace />}
        />
      </Routes>
    </Router>
  );
};

export default App;
