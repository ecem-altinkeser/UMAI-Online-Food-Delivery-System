import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import "../css/Restaurant.css";

const Restaurant = () => {
  const { id } = useParams(); // Get the restaurant ID from the URL
  const [restaurant, setRestaurant] = useState(null);
  const {
    isLoggedIn,
    favouriteRestaurants,
    setFavouriteRestaurants,
    cart,
    setCart,
  } = useOutletContext();

  useEffect(() => {
    // Mock API call to get the restaurant details (replace with actual API call)
    const fetchRestaurantDetails = () => {
      // Example data, you would replace this with an actual API call
      const restaurantData = [
        {
          id: 1,
          name: "Burger King",
          image: "/src/assets/burger-king.png",
          description: "Famous for burgers.",
        },
        {
          id: 2,
          name: "McDonald's",
          image: "/src/assets/mcdonalds.png",
          description: "The home of the Big Mac.",
        },
        {
          id: 3,
          name: "Popeyes",
          image: "/src/assets/popeyes.png",
          description: "Fried chicken at its finest.",
        },
        {
          id: 4,
          name: "Domino's",
          image: "/src/assets/dominos.png",
          description: "Pizza delivery, your way.",
        },
      ];

      const foundRestaurant = restaurantData.find(
        (rest) => rest.id === parseInt(id)
      );
      setRestaurant(foundRestaurant);
    };

    fetchRestaurantDetails();
  }, [id]); // Re-run the effect when the restaurant id changes

  const isFavourite = favouriteRestaurants.some(
    (fav) => fav.id === parseInt(id)
  );

  const toggleFavourite = () => {
    if (!isLoggedIn) {
      alert("You must be logged in to add favourites.");
      return;
    }

    if (isFavourite) {
      setFavouriteRestaurants((prev) =>
        prev.filter((rest) => rest.id !== parseInt(id))
      );
    } else {
      setFavouriteRestaurants((prev) => [...prev, restaurant]);
    }
  };

  const addToCart = () => {
    if (!restaurant) return;

    // Check if the restaurant is already in the cart
    const existingRestaurantIndex = cart.findIndex(
      (item) => item.id === restaurant.id
    );

    if (existingRestaurantIndex !== -1) {
      // If it's already in the cart, increase the quantity
      const updatedCart = [...cart];
      updatedCart[existingRestaurantIndex].quantity =
        updatedCart[existingRestaurantIndex].quantity + 1; // Increment quantity properly
      setCart(updatedCart);
    } else {
      // If it's not in the cart, add it with quantity 1
      setCart((prev) => [
        ...prev,
        { ...restaurant, quantity: 1, price: restaurant.price }, // Ensure quantity is initialized as 1
      ]);
    }
  };

  if (!restaurant) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <img
        src={restaurant.image}
        alt={restaurant.name}
        style={{ width: "200px", height: "auto" }}
      />
      <h2>{restaurant.name}</h2>
      <p>{restaurant.description}</p>
      <button onClick={toggleFavourite}>
        {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
      </button>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
};

export default Restaurant;