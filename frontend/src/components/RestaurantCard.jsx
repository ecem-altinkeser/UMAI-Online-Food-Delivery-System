import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/RestaurantCard.css";

const RestaurantCard = ({
  id,
  name,
  image,
  onFavouriteToggle,
  isFavourite,
  isLoggedIn,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/restaurant/${id}`);
  };

  return (
    <div className="restaurant-card" onClick={handleClick}>
      <img src={image} alt={name} />
      <p>{name}</p>
      {isLoggedIn && (
        <button onClick={onFavouriteToggle}>
          {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
        </button>
      )}
    </div>
  );
};

export default RestaurantCard;
