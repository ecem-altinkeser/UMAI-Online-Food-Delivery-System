// src/components/Layout.jsx
import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import SearchBar from "./SearchBar";
import "../css/App.css";
import { useGetAllRestaurantsQuery } from "../store";

const Layout = ({
  isLoggedIn,
  setIsLoggedIn,
  favouriteRestaurants,
  setFavouriteRestaurants,
  cart,
  setCart,
}) => {
  const { data: restaurants = [], refetch } = useGetAllRestaurantsQuery();
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userRole = user.role;
  useEffect(() => {
    refetch();
  }, [isLoggedIn]);
  const location = useLocation();
  const isDashboard =
    location.pathname.startsWith("/courier") ||
    location.pathname.startsWith("/restaurant");

  const handleSearch = (query) => {
    if (!query) {
      console.log("here");
      setFilteredRestaurants([]);
      return;
    }
    const lower = query.toLowerCase();
    setFilteredRestaurants(
      restaurants.filter((r) => {
        const nameMatch = r.restaurantName.toLowerCase().includes(lower);
        const cuisineMatch = r.cuisines?.some((c) =>
          c.name.toLowerCase().includes(lower)
        );
        return nameMatch || cuisineMatch;
      })
    );
  };

  return (
    <div>
      {(userRole === "COURIER" || userRole === "RESTAURANT") && isLoggedIn ? (
        <span className="header-text" style={{ cursor: "default" }}>
          umai
        </span>
      ) : (
        <Link to="/" className="header-text">
          umai
        </Link>
      )}

      {/* Always render buttons, but hide search input on dashboards */}
      <SearchBar
        hideSearchBar={isDashboard}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        handleSearch={handleSearch}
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
            restaurants,
            filteredRestaurants,
          }}
        />
      </main>
    </div>
  );
};

export default Layout;
