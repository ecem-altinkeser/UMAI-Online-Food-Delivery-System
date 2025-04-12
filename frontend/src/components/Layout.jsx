// src/components/Layout.jsx
import React from "react";
import { Outlet, Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import "../css/App.css";

const Layout = ({
  isLoggedIn,
  setIsLoggedIn,
  favouriteRestaurants,
  setFavouriteRestaurants,
  cart,
  setCart,
}) => {
  const handleSearch = (query) => {
    console.log("Search query:", query);
  };

  const user = JSON.parse(localStorage.getItem("user"));
  const userRole = user?.role;

  const handleUMAIClick = () => {
    if (!isLoggedIn || userRole === "CUSTOMER") {
      navigate("/"); // Go to main page
    }
    // Do nothing if logged in as RESTAURANT, COURIER, or ADMIN
  };

  return (
    <div>
      <Link to="/" className="header-text" onClick={handleUMAIClick}>
        umai
      </Link>
      <SearchBar
        placeholder="Search..."
        onSearch={handleSearch}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        favouriteRestaurants={favouriteRestaurants}
        setFavouriteRestaurants={setFavouriteRestaurants}
      />
      <main>
        <Outlet
          context={{
            isLoggedIn,
            setIsLoggedIn,
            favouriteRestaurants,
            setFavouriteRestaurants,
            cart,
            setCart,
          }}
        />
      </main>
    </div>
  );
};

export default Layout;
