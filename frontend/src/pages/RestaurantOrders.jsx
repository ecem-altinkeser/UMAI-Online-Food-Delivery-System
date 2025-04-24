import React, { useState, useEffect } from "react";
import axios from "axios";

export default function RestaurantOrders() {
    const restaurantId = JSON.parse(localStorage.getItem("user"))?.id;
    const [orders, setOrders] = useState([]);
    const [couriers, setCouriers] = useState([]);

    useEffect(() => {
        if (!restaurantId) return;

        // Fetch restaurant's orders from the new endpoint:
        axios
            .get(
                `http://localhost:8080/api/order/restaurant/${restaurantId}`
            )
            .then((res) => setOrders(res.data))
            .catch(console.error);

        // Fetch available couriers to assign
        axios
            .get("http://localhost:8080/api/couriers/available")
            .then((res) => setCouriers(res.data))
            .catch(() => setCouriers([]));
    }, [restaurantId]);

    const handleConfirm = (orderId) => {
        axios
            .put(`http://localhost:8080/api/orders/${orderId}/confirm`)
            .then(() =>
                setOrders((orders) =>
                    orders.map((o) =>
                        o.id === orderId ? { ...o, status: "CONFIRMED" } : o
                    )
                )
            )
            .catch(console.error);
    };

    const handleReject = (orderId) => {
        axios
            .put(`http://localhost:8080/api/orders/${orderId}/cancel`)
            .then(() =>
                setOrders((orders) =>
                    orders.map((o) =>
                        o.id === orderId ? { ...o, status: "CANCELED" } : o
                    )
                )
            )
            .catch(console.error);
    };

    const handleAssign = (orderId, courierId) => {
        axios
            .put(`http://localhost:8080/api/orders/${orderId}/assign`, { courierId })
            .then(() =>
                setOrders((orders) =>
                    orders.map((o) =>
                        o.id === orderId
                            ? { ...o, status: "COURIER_ASSIGNED" }
                            : o
                    )
                )
            )
            .catch(console.error);
    };

    return (
        <div className="restaurant-orders" style={{ padding: "2rem" }}>
            <h2>Restaurant Orders</h2>
            {orders.map((order) => (
                <div key={order.id} className="order-card">
                    <p>
                        <strong>Order #{order.id}</strong> — Status: {order.status}
                    </p>
                    <p>Customer Address: {order.customerAddress}</p>
                    <p>Total: ₺{order.totalPrice.toFixed(2)}</p>

                    {order.status === "PENDING" && (
                        <>
                            <button onClick={() => handleConfirm(order.id)}>
                                Confirm
                            </button>
                            <button onClick={() => handleReject(order.id)}>
                                Reject
                            </button>
                        </>
                    )}

                    {order.status === "CONFIRMED" && (
                        <select
                            defaultValue=""
                            onChange={(e) => handleAssign(order.id, e.target.value)}
                        >
                            <option value="" disabled>
                                Assign courier
                            </option>
                            {couriers.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.firstname} {c.lastname}
                                </option>
                            ))}
                        </select>
                    )}
                </div>
            ))}
        </div>
    );
}
