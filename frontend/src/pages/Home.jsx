import React, { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import RestaurantCard from "../components/RestaurantCard";
import { useGetAllRestaurantsQuery } from "../store";
import "../css/Home.css";

const cuisines = [
  { name: "Hamburger", image: "/src/assets/hamburger-cuisine.png" },
  { name: "Chicken", image: "/src/assets/chicken-cuisine.png" },
  { name: "Pizza", image: "/src/assets/pizza-cuisine.png" },
  { name: "Dessert", image: "/src/assets/dessert-cuisine.png" },
  { name: "Mexican", image: "/src/assets/mexican-cuisine.png" },
];

/*
const restaurants = [
  {
    id: 1,
    name: "Burger King",
    image: "/src/assets/burger-king.png",
    cuisine: "Hamburger",
    rating: 4.2,
    price: 10,
    calorie: 800,
  },
  {
    id: 2,
    name: "McDonald's",
    image: "/src/assets/mcdonalds.png",
    cuisine: "Hamburger",
    rating: 4.9,
    price: 9,
    calorie: 750,
  },
  {
    id: 3,
    name: "Popeyes",
    image: "/src/assets/popeyes.png",
    cuisine: "Chicken",
    rating: 4.5,
    price: 12,
    calorie: 900,
  },
  {
    id: 4,
    name: "Domino's",
    image: "/src/assets/dominos.png",
    cuisine: "Pizza",
    rating: 3.6,
    price: 3,
    calorie: 700,
  },
  {
    id: 5,
    name: "Best State",
    image: "/src/assets/best-state.png",
    cuisine: "Chicken",
    rating: 3.5,
    price: 4,
    calorie: 600,
  },
  {
    id: 6,
    name: "Desen Food",
    image: "/src/assets/desen-food.png",
    cuisine: "Dessert",
    rating: 4.0,
    price: 5,
    calorie: 500,
  },
  {
    id: 7,
    name: "Fresh Food",
    image: "/src/assets/fresh-food.png",
    cuisine: "Pizza",
    rating: 4.5,
    price: 7,
    calorie: 400,
  },
  {
    id: 8,
    name: "Taco Bell",
    image: "/src/assets/taco-bell.png",
    cuisine: "Mexican",
    rating: 4.4,
    price: 8,
    calorie: 550,
  },
  {
    id: 9,
    name: "Chili Food",
    image: "/src/assets/chili-food.png",
    cuisine: "Chicken",
    rating: 1.5,
    price: 13,
    calorie: 650,
  },
  {
    id: 10,
    name: "Tasty Bites",
    image: "/src/assets/tasty-bites.png",
    cuisine: "Dessert",
    rating: 3.7,
    price: 15,
    calorie: 850,
  },
];*/

const Home = () => {
  // 🔐 Simulate login state
  //const isLoggedIn = false; // Change to false to simulate logout
  const { isLoggedIn, favouriteRestaurants, setFavouriteRestaurants } =
    useOutletContext();

  const { data: restaurants, error, isLoading } = useGetAllRestaurantsQuery();
  console.log(restaurants);
  const [selectedCuisine, setSelectedCuisine] = useState(""); // Cuisine state
  const [sortedRestaurants, setSortedRestaurants] = useState([]);
  const [activeSort, setActiveSort] = useState(null); // Define activeSort
  const [sortState, setSortState] = useState({
    rating: 0,
    price: 0,
    calorie: 0,
    alphabetical: 0,
  });

  const getRandomCuisineIndex = () => {
    return Math.floor(Math.random() * 5); // 0 to 4 inclusive
  };

  useEffect(() => {
    if (restaurants) {
      setSortedRestaurants(restaurants);
    }
  }, [restaurants]);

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
        case "price":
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
          break;
        case "alphabetical":
          sortedData.sort((a, b) =>
            newSortState[criteria] === 1
              ? a.restaurant_name.localeCompare(b.restaurant_name)
              : b.restaurant_name.localeCompare(a.restaurant_name)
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
      const filteredRestaurants = restaurants.filter(
        (restaurant) => restaurant.cuisine === cuisine
      );
      setSortedRestaurants(filteredRestaurants);
    }
  };
  console.log(sortedRestaurants);
  return (
    <div className="home-container">
      {/* Cuisine filter buttons */}
      <div className="cuisine-filter">
        <h3>Select a Cuisine</h3>
        <div className="cuisine-list">
          {cuisines.map((cuisine) => (
            <div
              key={cuisine.name}
              className={`cuisine-item ${
                selectedCuisine === cuisine.name ? "selected" : ""
              }`}
              onClick={() => handleCuisineClick(cuisine.name)}
            >
              <img src={cuisine.image} alt={cuisine.name} />
              <p>{cuisine.name}</p>
            </div>
          ))}
        </div>
      </div>
      <hr className="section-divider" /> {/* Add this line here */}
      {isLoggedIn && favouriteRestaurants.length > 0 && (
        <>
          <div className="favourite-section">
            <h3>❤️ Your Favourite Restaurants</h3>
            <div className="restaurant-list">
              {favouriteRestaurants.map((rest) => (
                <RestaurantCard
                  key={rest.id}
                  id={rest.id}
                  name={rest.restaurantName}
                  image={rest.image}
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
        </button>
        <button
          onClick={() => handleSort("price")}
          className={
            activeSort === "price"
              ? sortState.price === 1
                ? "active-asc"
                : "active-desc"
              : ""
          }
        >
          Sort by Price
        </button>
        <button
          onClick={() => handleSort("calorie")}
          className={
            activeSort === "calorie"
              ? sortState.calorie === 1
                ? "active-asc"
                : "active-desc"
              : ""
          }
        >
          Sort by Calorie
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
        </button>
      </div>
      {/* Restaurant list */}
      <div className="restaurant-list">
        {sortedRestaurants.map((rest) => (
          <RestaurantCard
            key={rest.id}
            id={rest.id}
            name={rest.restaurantName}
            image={cuisines[getRandomCuisineIndex()].image}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
