import React, { useState, useEffect } from "react";
import { useParams, useOutletContext, useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/Restaurant.css";
import { useGetRestaurantByIdQuery } from "../store";
import { useGetMenuItemsByRestaurantIdQuery } from "../store";

const cuisines = [
  { name: "Hamburger", image: "/src/assets/hamburger-cuisine.png" },
  { name: "Chicken", image: "/src/assets/chicken-cuisine.png" },
  { name: "Pizza", image: "/src/assets/pizza-cuisine.png" },
  { name: "Dessert", image: "/src/assets/dessert-cuisine.png" },
  { name: "Mexican", image: "/src/assets/mexican-cuisine.png" },
];

const PublicRestaurant = () => {
  const { id } = useParams(); // Restaurant ID'sini URL'den al
  const { data: Restaurant, isLoading: restaurantLoading } =
    useGetRestaurantByIdQuery(id);
  const { data: menuItems, isLoading: menuLoading } =
    useGetMenuItemsByRestaurantIdQuery(id);
  const [restaurant, setRestaurant] = useState(null);
  const [name, setName] = useState("");
  const [favourite, setFavourite] = useState(false);
  const [discount, setDiscount] = useState(null);

  useEffect(() => {
    fetchActiveDiscount();
  }, []);

  const fetchActiveDiscount = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/discount/active-discount"
      );
      if (res.data) {
        setDiscount(res.data);
        console.log(discount);
      }
    } catch (error) {
      console.error("Failed to fetch active discount:", error);
    }
  };

  const {
    isLoggedIn,
    favouriteRestaurants,
    setFavouriteRestaurants,
    cart,
    setCart,
  } = useOutletContext();

  const getRandomCuisineIndex = () => {
    return Math.floor(Math.random() * 5); // 0 to 4 inclusive
  };

  useEffect(() => {
    if (Restaurant) {
      setRestaurant(Restaurant);
      setName(Restaurant.restaurantName);
      console.log("here");
      console.log(Restaurant);
    }
  }, [Restaurant]);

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

    const itemWithRestaurant = {
      ...item,
      quantity: 1,
      restaurantId: restaurant.id, // restaurant objesinden alınan ID
    };

    const existingItem = cart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCart([...cart, itemWithRestaurant]);
    }
  };

  if (restaurantLoading || menuLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="restaurant-page">
      <div className="restaurant-container">
        <div className="restaurant-header">
          <img
            src={cuisines[getRandomCuisineIndex()].image}
            alt={Restaurant.restaurantName}
            style={{ width: "200px", height: "auto" }}
          />
          <h1>{name}</h1>
          <p>{Restaurant.description}</p>
          {isLoggedIn && (
            <button onClick={toggleFavourite}>
              {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
            </button>
          )}
        </div>

        <div className="menu-section">
          <h2>Menu</h2>
          <div className="menu-items">
            {/* Check if menuItems is available, if not display "No items available" */}
            {menuItems && menuItems.length > 0 ? (
              menuItems.map((item) => {
                const discountedPrice = discount
                  ? (
                      item.price *
                      (1 - discount.discountPercentage / 100)
                    ).toFixed(2)
                  : item.price;

                return (
                  <div key={item.id} className="menu-item">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    {discount ? (
                      <p>
                        <span
                          style={{
                            textDecoration: "line-through",
                            color: "gray",
                            marginRight: "8px",
                          }}
                        >
                          ${item.price}
                        </span>
                        <span style={{ fontWeight: "bold", color: "green" }}>
                          ${discountedPrice}
                        </span>
                      </p>
                    ) : (
                      <p>${item.price}</p>
                    )}
                    <button onClick={() => handleAddToCart(item)}>
                      Add to Cart
                    </button>
                  </div>
                );
              })
            ) : (
              <p>No items available for this restaurant.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicRestaurant;
