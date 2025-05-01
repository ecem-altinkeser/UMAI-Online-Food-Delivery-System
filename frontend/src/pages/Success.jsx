// src/pages/Success.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/Success.css"; // Import the CSS file

const Success = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };
  return (
    <div className="success-container">
       <div className="text-and-button">
        <h1>Order placed successfully!</h1>
        <button className="go-home-button" onClick={handleGoHome}>
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default Success;
