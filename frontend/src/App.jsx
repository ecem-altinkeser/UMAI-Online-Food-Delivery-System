// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import Restaurant from "./pages/Restaurant";
import Cart from "./pages/Cart";
import Layout from "./components/Layout";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [favouriteRestaurants, setFavouriteRestaurants] = useState([]);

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
            />
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/cart" element={<Cart />} />
        </Route>

        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </Router>
  );
};

export default App;
