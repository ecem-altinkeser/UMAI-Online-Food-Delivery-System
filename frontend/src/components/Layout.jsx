// src/components/Layout.jsx
import React from "react";
import { Outlet, Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import "../css/App.css"; // for .header-text styling

const Layout = ({
  isLoggedIn,
  setIsLoggedIn,
  favouriteRestaurants,
  setFavouriteRestaurants,
  cart,
  setCart,
}) => {
  const handleSearch = (query) => {
    // You can implement search logic here if needed
    console.log("Search query:", query);
  };

  return (
    <div>
      <Link to="/" className="header-text">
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
