import React, { useState, useEffect } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import RestaurantCard from "../components/RestaurantCard";
import "../css/Home.css";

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

const Home = () => {
  // 🔐 Simulate login state
  //const isLoggedIn = false; // Change to false to simulate logout
  const {
    isLoggedIn,
    favouriteRestaurants,
    setFavouriteRestaurants,
    restaurants,
    filteredRestaurants,
  } = useOutletContext();

  //const { data: restaurants, error, isLoading } = useGetAllRestaurantsQuery();
  const [selectedCuisine, setSelectedCuisine] = useState(""); // Cuisine state
  const [sortedRestaurants, setSortedRestaurants] = useState([]);
  const [activeSort, setActiveSort] = useState(null); // Define activeSort
  const [sortState, setSortState] = useState({
    rating: 0,
    price: 0,
    calorie: 0,
    alphabetical: 0,
  });
  const [discount, setDiscount] = useState(null);
  const [cuisineTypes, setCuisineTypes] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (isLoggedIn) {
      const userString = localStorage.getItem("user");
      if (!userString) return;

      const user = JSON.parse(userString);
      const customerId = user?.id;

      if (!customerId) return;
      axios
        .get(
          `http://localhost:8080/api/customer-favorite/${customerId}/favorites`,
          {headers: { Authorization: `Bearer ${token}` }},
        )
        .then((response) => {
          setFavouriteRestaurants(response.data); // Update state with the user's favorites
        })
        .catch((error) => {
          console.error("Error fetching user favorites:", error);
        });
    }
  }, [isLoggedIn]);

  useEffect(() => {
    axios
      .get(
        "http://localhost:8080/api/cuisine/get-cuisine-types", 
      )
      .then((response) => {
        setCuisineTypes(response.data);
      })
      .catch((error) => {
        console.error("Error while fetching cuisine types.");
      });
  }, []);

  useEffect(() => {
    fetchActiveDiscount();
  }, []);

  const fetchActiveDiscount = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/discount/active-discount",
      );
      if (res.data) {
        setDiscount(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch active discount:", error);
    }
  };

  useEffect(() => {
    if (discount) {
      alert(
        `🎉 There is a ${discount.discountPercentage}% discount on all menus!`
      );
    }
  }, [discount]);

  const getRandomCuisineIndex = (n) => {
    return Math.floor(Math.random() * n); // 0 to 4 inclusive
  };

  useEffect(() => {
    if (restaurants) {
      if (filteredRestaurants.length != 0) {
        setSortedRestaurants(filteredRestaurants);
      } else {
        setSortedRestaurants(restaurants);
      }
    }
  }, [restaurants, filteredRestaurants]);

  // Function to handle adding/removing from favourites
  const handleFavouriteToggle = (restaurant) => {
    setFavouriteRestaurants((prevFavourites) => {
      if (prevFavourites.some((fav) => fav.id === restaurant.id)) {
        return prevFavourites.filter((fav) => fav.id !== restaurant.id);
      } else {
        return [...prevFavourites, restaurant];
      }
    });
  };

  const handleSort = (criteria) => {
    const newSortState = { ...sortState };

    if (activeSort !== criteria) {
      newSortState[criteria] = 1;
      newSortState[activeSort] = 0;
    } else {
      const currentState = newSortState[criteria];
      if (currentState === 0) {
        newSortState[criteria] = 1;
      } else if (currentState === 1) {
        newSortState[criteria] = -1;
      } else {
        newSortState[criteria] = 0;
      }
    }

    setSortState(newSortState);

    const sortedData = [...sortedRestaurants]; // 🔧 FIXED HERE

    if (newSortState[criteria] === 0) {
      setActiveSort(null);
      setSortedRestaurants(
        selectedCuisine
          ? restaurants.filter((r) => r.cuisine === selectedCuisine)
          : restaurants
      );
    } else {
      setActiveSort(criteria);

      switch (criteria) {
        case "rating":
          sortedData.sort((a, b) =>
            newSortState[criteria] === 1
              ? a.rating - b.rating
              : b.rating - a.rating
          );
          break;
        /*case "price":
          sortedData.sort((a, b) =>
            newSortState[criteria] === 1 ? a.price - b.price : b.price - a.price
          );
          break;
        case "calorie":
          sortedData.sort((a, b) =>
            newSortState[criteria] === 1
              ? a.calorie - b.calorie
              : b.calorie - a.calorie
          );
          break;*/
        case "alphabetical":
          sortedData.sort((a, b) =>
            newSortState[criteria] === 1
              ? a.restaurantName.localeCompare(b.restaurantName)
              : b.restaurantName.localeCompare(a.restaurantName)
          );
          break;
        default:
          break;
      }

      setSortedRestaurants(sortedData);
    }
  };

  const handleCuisineClick = (cuisine) => {
    if (selectedCuisine === cuisine) {
      setSelectedCuisine(""); // Remove filter
      setSortedRestaurants(restaurants); // Show all restaurants
    } else {
      setSelectedCuisine(cuisine); // Apply filter
      console.log(restaurants);
      const cuisineRestaurants = restaurants.filter((restaurant) =>
        restaurant.cuisines.some((c) => c.name === cuisine)
      );
      console.log(cuisineRestaurants);
      setSortedRestaurants(cuisineRestaurants);
    }
  };
  return (
    <div className="home-container">
      {/* Cuisine filter buttons */}
      <div className="cuisine-filter">
        <h3>Select a Cuisine</h3>
        <div className="cuisine-list">
          {cuisineTypes.map((cuisine) => (
            <div
              key={cuisine.name}
              className={`cuisine-item ${
                selectedCuisine === cuisine.name ? "selected" : ""
              }`}
              onClick={() => handleCuisineClick(cuisine.name)}
            >
              <img
                src={`data:image/jpeg;base64,${cuisine.image}`}
                alt={cuisine.name}
              />
              <p>{cuisine.name}</p>
            </div>
          ))}
        </div>
      </div>
      <hr className="section-divider" /> {/* Add this line here */}
      {isLoggedIn && favouriteRestaurants.length > 0 && (
        <>
          <div className="favourite-section">
            <h3>❤️ Your Favourite Restaurants:</h3>
            <div className="restaurant-list">
              {favouriteRestaurants.map((rest) => (
                <RestaurantCard
                  key={rest.id}
                  id={rest.id}
                  name={rest.restaurantName}
                  image={restaurantImg[getRandomCuisineIndex(6)].image}
                />
              ))}
            </div>
          </div>
          <hr className="section-divider" /> {/* Add this line here */}
        </>
      )}
      <p className="restaurant-header">
        <strong>{selectedCuisine ? `${selectedCuisine} ` : "All "}</strong>
        Restaurants:
      </p>
      <div className="sort-buttons">
        <button
          onClick={() => handleSort("rating")}
          className={
            activeSort === "rating"
              ? sortState.rating === 1
                ? "active-asc"
                : "active-desc"
              : ""
          }
        >
          Sort by Rating
          {activeSort === "rating" && (sortState.rating === 1 ? " ↑" : " ↓")}
        </button>
        <button
          onClick={() => handleSort("alphabetical")}
          className={
            activeSort === "alphabetical"
              ? sortState.alphabetical === 1
                ? "active-asc"
                : "active-desc"
              : ""
          }
        >
          Sort Alphabetically
          {activeSort === "alphabetical" &&
            (sortState.alphabetical === 1 ? " ↑" : " ↓")}
        </button>
      </div>
      {/* Restaurant list */}
      <div className="restaurant-list">
        {sortedRestaurants.map((rest) => (
          <RestaurantCard
            key={rest.id}
            id={rest.id}
            name={rest.restaurantName}
            image={restaurantImg[getRandomCuisineIndex(6)].image}
            rating={rest.rating}
            photoBase64={rest.photoBase64}
            photoContentType={rest.photoContentType}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
