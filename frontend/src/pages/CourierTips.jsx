import React, { useState, useEffect } from "react";

export default function Couriertips() {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    // Simulating fetch with dummy data
    const dummyTips = [
      { orderId: "123", tipAmount: 5.0 },
      { orderId: "124", tipAmount: 3.5 },
      { orderId: "125", tipAmount: 7.25 },
    ];
    setTips(dummyTips);
  }, []);

  const totalTips = tips.reduce((sum, tip) => sum + tip.tipAmount, 0);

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

      {/* Total Tip Amount */}
      <p
        style={{
          fontSize: "21px",
          fontWeight: "500",
          marginBottom: "16px",
        }}
      >
        Total Tip Amount: ${totalTips.toFixed(2)}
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
                <strong>Tip Amount:</strong> ${tip.tipAmount.toFixed(2)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
