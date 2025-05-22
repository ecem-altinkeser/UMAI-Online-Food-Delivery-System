// src/components/SearchBar.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/SearchBar.css";

const SearchBar = ({
  hideSearchBar = false,
  isLoggedIn,
  setIsLoggedIn,
  handleSearch,
  favouriteRestaurants,
  setFavouriteRestaurants,
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userRole = user.role;

  const handleLoginClick = () => navigate("/login");
  const handleSignUpClick = () => navigate("/signup");
  const handleProfileClick = () => {
    switch (userRole) {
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
  const handleCartClick = () => {
    // sadece CUSTOMER rolündekiler görüp tıklayabilsin
    if (isLoggedIn && userRole === "CUSTOMER") {
      navigate("/cart");
    }
  };
  const handleLogoutClick = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch(query.trim());
      navigate("/");
    }
  };

  return (
    <div className="search-bar-container">
      {(!isLoggedIn || userRole === "CUSTOMER") && !hideSearchBar && (
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
      )}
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

        {/* Sadece CUSTOMER rolündekiler için göster */}
        {isLoggedIn && userRole === "CUSTOMER" && (
          <button className="cart-button" onClick={handleCartClick}>
            <img src="/src/assets/cart.png" alt="Cart" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
