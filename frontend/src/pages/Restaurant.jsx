import React, { useState, useEffect } from "react";
import { useParams, useOutletContext } from "react-router-dom";
import "../css/Restaurant.css";

const PublicRestaurant = () => {
  const { id } = useParams(); // Get the restaurant ID from the URL
  const [restaurant, setRestaurant] = useState(null);
  const [favourite, setFavourite] = useState(false);
  const [cart, setCart] = useState([]);

  const { isLoggedIn, favouriteRestaurants, setFavouriteRestaurants } =
    useOutletContext();

  useEffect(() => {
    // Mock API call to get the restaurant details (replace with actual API call)
    const fetchRestaurantDetails = () => {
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
  }, [id]);

  const menuItems = [
    {
      id: 1,
      name: "Burger",
      price: 5.99,
      description: "Delicious beef burger",
    },
    {
      id: 2,
      name: "Pizza",
      price: 8.99,
      description: "Cheese and tomato pizza",
    },
    {
      id: 3,
      name: "Pasta",
      price: 7.99,
      description: "Pasta with tomato sauce",
    },
    { id: 4, name: "Salad", price: 3.99, description: "Fresh vegetable salad" },
    { id: 5, name: "Donut", price: 3.99, description: "Sweat and Fun" },
    { id: 6, name: "Chicken", price: 3.99, description: "Terbiyeli tavuk" },
  ];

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

  const handleAddToCart = (item) => {
    if (!isLoggedIn) {
      alert("You must be logged in to add to cart.");
      return;
    }

    const existingItemIndex = cart.findIndex(
      (cartItem) => cartItem.id === item.id
    );

    if (existingItemIndex !== -1) {
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart((prev) => [...prev, { ...item, quantity: 1 }]);
    }
  };

  if (!restaurant) {
    return <div>Loading...</div>;
  }

  return (
    <div className="restaurant-container">
      <div className="restaurant-header">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          style={{ width: "200px", height: "auto" }}
        />
        <h1>{restaurant.name}</h1>
        <p>{restaurant.description}</p>
        {isLoggedIn && (
          <button onClick={toggleFavourite}>
            {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
          </button>
        )}
      </div>

      <div className="menu-section">
        <h2>Menu</h2>
        <div className="menu-items">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-item">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p>${item.price}</p>
              <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PublicRestaurant;
