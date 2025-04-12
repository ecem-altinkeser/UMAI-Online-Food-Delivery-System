// src/pages/Restaurant.jsx
import React, { useState, useEffect } from "react";
import { useParams, useOutletContext, useNavigate } from "react-router-dom";
import "../css/Restaurant.css";

const Restaurant = () => {
  const { id } = useParams(); // Restaurant ID'sini URL'den al
  const [restaurant, setRestaurant] = useState(null);
  const [favourite, setFavourite] = useState(false);

  // Artık local cart state yerine context üzerinden alıyoruz.
  const {
    isLoggedIn,
    favouriteRestaurants,
    setFavouriteRestaurants,
    cart,
    setCart,
  } = useOutletContext();

  // Opsiyonel: Ürün ekledikten sonra kullanıcıyı sepete yönlendirmek için navigate kullanımı.
  const navigate = useNavigate();

  useEffect(() => {
    // Mock API çağrısı (gerçek API çağrısıyla değiştirebilirsin)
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
    { id: 5, name: "Donut", price: 3.99, description: "Sweet and Fun" },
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
    // Sepetinizde aynı ürün var mı kontrol et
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
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    // İsteğe bağlı: Ürünü ekledikten sonra otomatik sepete yönlendir.
    // navigate("/cart");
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

export default Restaurant;
