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
import CourierProfile from "./pages/CourierProfile";
import CustomerProfile from "./pages/CustomerProfile";
import AdminPage from "./pages/AdminPage";
import ResetPassword  from "./pages/ResetPassword";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [favouriteRestaurants, setFavouriteRestaurants] = useState([]);

  // Cart state'ini localStorage'dan yükle (başlangıçta varsa)
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // Her cart değişikliğinde localStorage'ı güncelle
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const user = JSON.parse(localStorage.getItem("user"));
  const userRole = user?.role;

  const getDashboardRoute = () => {
    if (!isLoggedIn) return <Navigate to="/login" />;
    switch (userRole) {
      case "COURIER":
        return <Navigate to="/courier-profile" />;
      case "RESTAURANT":
        return <RestaurantProfile />;
      case "CUSTOMER":
        return <CustomerProfile />;
      case "ADMIN":
        console.log("adminsldnf");
        return <Navigate to="/admin-profile" />;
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
              cart={cart}
              setCart={setCart}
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
                <RestaurantProfile />
              ) : userRole === "ADMIN" ? (
                <Navigate to="/admin-profile" replace />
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

        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/courier-profile" element={<CourierProfile />} />
        <Route path="/restaurant-profile" element={<RestaurantProfile />} />
        <Route path="/admin-profile" element={<AdminPage />} />
        <Route path="reset-password"  element={<ResetPassword />} />
      </Routes>
    </Router>
  );
};

export default App;