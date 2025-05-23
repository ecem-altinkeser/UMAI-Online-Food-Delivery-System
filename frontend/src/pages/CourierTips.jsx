import React, { useState, useEffect } from "react";
import axios from "axios";

export default function CourierTips() {
  const user = JSON.parse(localStorage.getItem("user"));
  console.log("userr", user);
  const [deliveredOrders, setDeliveredOrders] = useState([]);
  const [tips, setTips] = useState([]);
  const [totalTip, setTotalTip] = useState(0);

  useEffect(() => {
    if (!user?.user.id) return;

    async function fetchDeliveredOrdersAndTips() {
      const token = localStorage.getItem("token");
      try {
        // 1. Fetch delivered orders for this courier
        const res = await axios.get(
          `http://localhost:8080/api/courier/${user.user.id}/delivered-orders`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        const orders = res.data;
        console.log("orders", orders);
        setDeliveredOrders(orders);

        // 2. For each order, fetch tip info with JWT token
        const tipsArray = [];
        for (const order of orders) {
          try {
            const tipRes = await fetch(
              `http://localhost:8080/api/order/${order.id}/tip`,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );
            if (!tipRes.ok) continue;
            const tipData = await tipRes.json();
            if (tipData.tipAmount > 0) {
              tipsArray.push({
                orderId: order.id,
                tipAmount: tipData.tipAmount,
              });
            }
          } catch (err) {
            console.error(`Error fetching tip for order ${order.id}:`, err);
          }
        }

        setTips(tipsArray);

        // 3. Calculate total tips
        const total = tipsArray.reduce((acc, t) => acc + t.tipAmount, 0);
        setTotalTip(total);
      } catch (error) {
        console.error("Failed to fetch delivered orders or tips", error);
        setDeliveredOrders([]);
        setTips([]);
        setTotalTip(0);
      }
    }

    fetchDeliveredOrdersAndTips();
  }, [user?.user.id]);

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
        style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px" }}
      >
        My Tips
      </h2>

      <p style={{ fontSize: "21px", fontWeight: "500", marginBottom: "16px" }}>
        Total Tip Amount: ₺{totalTip.toFixed(2)}
      </p>

      {tips.length === 0 ? (
        <p>No tips received yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tips.map((tip) => (
            <li
              key={tip.orderId}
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
