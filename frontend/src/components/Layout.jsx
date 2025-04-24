// src/components/Layout.jsx
import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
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
  const { data: restaurants, error, isLoading } = useGetAllRestaurantsQuery();
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userRole = user.role;
  const handleSearch = (query) => {
    if (!query || !restaurants) {
      setFilteredRestaurants([]); // Clear filter if empty
      return;
    }

    const lowerQuery = query.toLowerCase();

    const filtered = restaurants.filter((restaurant) => {
      const nameMatch = restaurant.restaurantName.toLowerCase().includes(lowerQuery);

      // If cuisine is an array like: ['Japanese', 'Sushi']
      const cuisineMatch = restaurant.cuisines?.some((cuisine) =>
        cuisine.name.toLowerCase().includes(lowerQuery)
      );

      return nameMatch || cuisineMatch;
    });

    setFilteredRestaurants(filtered);
    console.log(filtered);
  };


  return (
    <div>
      {userRole === "COURIER" ? (
        // inactive header
        <span
          className="header-text"
          style={{ cursor: "default" }}
          title="Home disabled for couriers"
        >
          umai
        </span>

      ) : userRole === "RESTAURANT" ? (
        <span
          className="header-text"
          style={{ cursor: "default" }}
          title="Home disabled for restaurants"
        >
          umai
        </span>
      ) : (
        <Link to="/" className="header-text">
          umai
        </Link>
      )}
      <SearchBar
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
            filteredRestaurants
          }}
        />
      </main>
    </div>
  );
};

export default Layout;
