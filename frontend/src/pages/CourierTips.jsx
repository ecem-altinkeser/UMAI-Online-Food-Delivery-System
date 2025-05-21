// src/pages/CourierTips.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Couriertips() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [tips, setTips] = useState([]);
  const [totalTip, setTotalTip] = useState(0);

  useEffect(() => {
    if (!user?.id) return;

    console.log("user id for tips:", user.id);

    axios
      .get(`http://localhost:8080/api/courier/${user.id}/tips`)
      .then((res) => setTips(res.data))
      .catch((err) => {
        console.error("Failed to fetch tips", err);
        setTips([]);
      });

    axios
      .get(`http://localhost:8080/api/courier/${user.id}/total-tip`)
      .then((res) => {
        console.log("Fetched total tip:", res.data);
        setTotalTip(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch total tip", err);
        setTotalTip(0);
      });
  }, [user?.id]);

  return (
    <div
      className="courier-tips"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        padding: "20px",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h2
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          marginBottom: "16px",
        }}
      >
        My Tips
      </h2>

      <p
        style={{
          fontSize: "21px",
          fontWeight: "500",
          marginBottom: "16px",
        }}
      >
        Total Tip Amount: ₺{totalTip.toFixed(2)}
      </p>

      {tips.length === 0 ? (
        <p>No tips received yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tips.map((tip, index) => (
            <li
              key={index}
              style={{
                padding: "16px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
                marginBottom: "12px",
              }}
            >
              <p style={{ margin: "4px 0" }}>
                <strong>Order ID:</strong> {tip.orderId}
              </p>
              <p style={{ margin: "4px 0" }}>
                <strong>Tip Amount:</strong> ₺{tip.tipAmount.toFixed(2)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}