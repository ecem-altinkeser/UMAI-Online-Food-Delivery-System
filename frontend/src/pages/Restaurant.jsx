import React, { useState, useEffect } from "react";
import { useParams, useOutletContext, useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/Restaurant.css";
import { useGetRestaurantByIdQuery } from "../store";
import { useGetMenuItemsByRestaurantIdQuery } from "../store";
import defaultImg from "../assets/r1.jpg";

const cuisines = [
  { name: "Hamburger", image: "/src/assets/hamburger-cuisine.png" },
  { name: "Chicken", image: "/src/assets/chicken-cuisine.png" },
  { name: "Pizza", image: "/src/assets/pizza-cuisine.png" },
  { name: "Dessert", image: "/src/assets/dessert-cuisine.png" },
  { name: "Mexican", image: "/src/assets/mexican-cuisine.png" },
];

const restaurantImg = [
  { name: "r1", image: "/src/assets/r1.jpg" },
  { name: "r2", image: "/src/assets/r2.jpg" },
  { name: "r3", image: "/src/assets/r3.jpg" },
  { name: "r4", image: "/src/assets/r4.jpg" },
  { name: "r5", image: "/src/assets/r5.jpg" },
  { name: "r6", image: "/src/assets/r6.jpg" },
];

<h3>Reviews</h3>
{
  reviews.length === 0 ? (
    <p>No reviews yet.</p>
  ) : (
    reviews.map((review, index) => (
      <div key={index} className="review-card">
        <p>
          <strong>{review.customerName || "Anonymous"}</strong>
        </p>
        <p>{review.comment}</p>
        <div className="star-rating-in-resPage">
          {[...Array(review.rating)].map((_, i) => (
            <span key={i} style={{ color: "gold" }}>★</span>
          ))}
        </div>
      </div>
    ))
  )
}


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
    return Math.floor(Math.random() * 6); // 0 to 4 inclusive
  };

  useEffect(() => {
    if (Restaurant) {
      setRestaurant(Restaurant);
      setName(Restaurant.restaurantName);
      console.log("here"); //
      console.log(Restaurant); //
    }
  }, [Restaurant]);

  const isFavourite = favouriteRestaurants.some(
    (fav) => fav.id === parseInt(id)
  );

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (Restaurant) {
      setRestaurant(Restaurant);
      setName(Restaurant.restaurantName);

      axios
        .get(`http://localhost:8080/api/review/restaurant/${id}`)
        .then((res) => {
          setReviews(res.data);
        })
        .catch((err) => {
          console.error("Failed to fetch reviews:", err);
          setReviews([]); // boş geç fallback
        });
    }
  }, [Restaurant]);


  const toggleFavourite = () => {
    if (!isLoggedIn) {
      alert("You must be logged in to add favourites.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const customerId = user?.id;
    console.log("customerId: ", customerId);

    if (!customerId) {
      console.error("Customer ID not found in localStorage.");
      return;
    }
    if (isFavourite) {
      axios
        .delete(
          `http://localhost:8080/api/customer-favorite/${customerId}/remove-favorite/${id}`
        )
        .then(() => {
          setFavouriteRestaurants((prev) =>
            prev.filter((rest) => rest.id !== restaurant.id)
          );
        })
        .catch((error) => {
          console.error("Error removing favorite restaurant:", error);
        });
    } else {
      axios
        .post(
          `http://localhost:8080/api/customer-favorite/${customerId}/add-favorites/${id}`
        )
        .then(() => {
          setFavouriteRestaurants((prev) => [...prev, restaurant]);
        })
        .catch((error) => {
          console.error("Error adding favorite restaurant:", error);
        });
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
      restaurantName: restaurant.restaurantName,
    };
    console.log("rNameeeeee:   " + restaurant.restaurantName); //
    console.log("Item being added to cart:", itemWithRestaurant);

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
  const headerSrc = restaurant?.photoBase64
    ? `data:${restaurant.photoContentType};base64,${restaurant.photoBase64}`
    : defaultImg;

  return (
    <div className="restaurant-page">
      <div className="restaurant-container">
        <div className="restaurant-header">
          <img
            src={headerSrc}
            alt={name}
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
                return (
                  <div key={item.id} className="menu-item">
                    <h3>{item.name}</h3>
                    <img src={`data:image/jpeg;base64,${item.image}`} />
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
                          ${item.discountedPrice}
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

        <div className="review-section">
          <h4>Review(s)</h4>
          <div className="restaurant-reviews">
            {/*  review text, rating, customer   */}
            {reviews.length === 0 ? (
              <p>No reviews yet.</p>
            ) : (
              reviews.map((review, index) => (
                <div key={index} className="review-card">
                  <p>
                    <strong>{review.customerName || "Anonymous"}</strong>
                  </p>
                  <p>{review.comment}</p>
                  <div className="star-rating-in-resPage">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} style={{ color: "gold" }}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicRestaurant;
