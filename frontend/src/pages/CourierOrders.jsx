import React from "react";

const CourierOrders = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Courier Profile</h1>
      <p>Welcome, {user?.name || "Courier"}!</p>
      <p>This is your profile page. Your role is: <strong>{user?.role}</strong></p>
    </div>
  );
};

export default CourierOrders;