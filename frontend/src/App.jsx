import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import Restaurant from "./pages/Restaurant";
import Cart from "./pages/Cart";
import Layout from "./components/Layout";
import Payment from "./pages/Payment";
import ChangePassword from "./pages/ChangePassword";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [favouriteRestaurants, setFavouriteRestaurants] = useState([]);
  const [cart, setCart] = useState([]); // Initialize cart state here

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
          <Route path="/" element={<Home />} />
          <Route
            path="/profile"
            element={<Profile setIsLoggedIn={setIsLoggedIn} />}
          />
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
      </Routes>
    </Router>
  );
};

export default App;
