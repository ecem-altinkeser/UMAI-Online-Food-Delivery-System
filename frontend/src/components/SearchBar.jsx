import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/SearchBar.css";

const SearchBar = ({ isLoggedIn, setIsLoggedIn, handleSearch, favouriteRestaurants, setFavouriteRestaurants }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleLoginClick = () => {
    navigate("/login");
  };

  const handleSignUpClick = () => {
    navigate("/signup");
  };

  const handleProfileClick = () => {
    // pull role from localStorage
    const user = JSON.parse(localStorage.getItem("user")) || {};
    switch (user.role) {
      case "COURIER":
        navigate("/courier/profile");
        break;
      case "RESTAURANT":
        navigate("/restaurant/profile");
        break;
      case "CUSTOMER":
        navigate("/profile");
        break;
      case "ADMIN":
        navigate("/admin-profile");
        break;
      default:
        navigate("/");
    }
  };

  const user = JSON.parse(localStorage.getItem("user"));
  const userRole = user?.role;

  const handleCartClick = () => {
    if (isLoggedIn && userRole === "CUSTOMER") {
      navigate("/cart");
    }
    //else {
    //  alert("You must be logged in to view your cart.");
    //}
  };

  const handleLogoutClick = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false); // Log out the user
    navigate("/"); // Redirect to main page
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch(query.trim());
      navigate("/");
    }
  };


  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder={"Search..."}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
      <div className="buttons">
        {isLoggedIn ? (
          <>
            <button className="login-button" onClick={handleLogoutClick}>
              Log Out
            </button>
            <button className="profile-button" onClick={handleProfileClick}>
              My Profile
            </button>
          </>
        ) : (
          <>
            <button className="login-button" onClick={handleLoginClick}>
              Log In
            </button>
            <button className="signup-button" onClick={handleSignUpClick}>
              Sign Up
            </button>
          </>
        )}

        <button className="cart-button" onClick={handleCartClick}>
          <img src="/src/assets/cart.png" alt="Cart" />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
