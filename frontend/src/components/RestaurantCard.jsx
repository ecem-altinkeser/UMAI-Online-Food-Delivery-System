import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/RestaurantCard.css";
import defaultImg from "../assets/r1.jpg";
const RestaurantCard = ({
  id,
  name,
  image,
  onFavouriteToggle,
  isFavourite,
  isLoggedIn,
  rating, // New prop
  photoBase64,
  photoContentType,
}) => {
  const navigate = useNavigate();

  const src = photoBase64
    ? `data:${photoContentType};base64,${photoBase64}`
    : defaultImg;

  const handleClick = () => {
    navigate(`/restaurant/${id}`);
  };

  return (
    <div className="restaurant-card" onClick={handleClick}>
      <img src={src} alt={name} />
      <div className="restaurant-info">
        <p className="restaurant-name">{name}</p>
        {rating !== undefined && (
          <p className="restaurant-rating">
            {rating.toFixed(1)} <span className="star">★</span>
          </p>
        )}
      </div>
      {isLoggedIn && (
        <button
          onClick={(e) => {
            e.stopPropagation(); // prevent card click navigation
            onFavouriteToggle();
          }}
        >
          {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
        </button>
      )}
    </div>
  );
};

export default RestaurantCard;
