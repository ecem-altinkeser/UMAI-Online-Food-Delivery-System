// src/pages/CourierPreviousOrders.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CourierPreviousOrders() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [deliveredOrders, setDeliveredOrders] = useState([]);

    useEffect(() => {
        if (!user?.id) return;
        axios
            .get(`http://localhost:8080/api/courier/${user.id}/delivered-orders`)
            .then((res) => setDeliveredOrders(res.data))
            .catch((err) => {
                console.error("Failed to fetch delivered orders", err);
                setDeliveredOrders([]);
            });
    }, [user?.id]);

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <h2>Previous Orders</h2>
            {deliveredOrders.length === 0 ? (
                <p>No delivered orders found.</p>
            ) : (
                <ul style={{ listStyle: "none", padding: 0 }}>
                    {deliveredOrders.map((order) => (
                        <li
                            key={order.id || order.orderId}
                            style={{
                                border: "1px solid #ccc",
                                borderRadius: "8px",
                                padding: "12px",
                                marginBottom: "12px",
                            }}
                        >
                            <p><strong>Order #{order.id || order.orderId}</strong></p>
                            <p>Total: ₺{order.totalPrice?.toFixed(2) ?? "0.00"}</p>
                            <p>Tip Received: ₺{order.tipAmount?.toFixed(2) ?? "0.00"}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}