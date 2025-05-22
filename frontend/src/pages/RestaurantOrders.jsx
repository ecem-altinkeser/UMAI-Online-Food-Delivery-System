import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/RestaurantOrders.css";


export default function RestaurantOrders() {
    const restaurantId = JSON.parse(localStorage.getItem("user"))?.user.id;
    const [orders, setOrders] = useState([]);
    const [couriersMap, setCouriersMap] = useState({});
    const token = localStorage.getItem("token");
    useEffect(() => {
        if (!restaurantId) return;

        axios
            .get(`http://localhost:8080/api/restaurant/${restaurantId}/orders`, {headers: {
                "Authorization": `Bearer ${token}`,
            },})
            .then((res) => {
                if (Array.isArray(res.data)) {
                    setOrders(res.data);
                    console.log("rest order", res.data);
                } else {
                    console.error("Expected array, got:", res.data);
                    setOrders([]); // fallback to empty array to avoid crash
                }
            })
    }, [restaurantId]);

    const fetchAvailableCouriers = (orderId) => {
        axios
            .get(`http://localhost:8080/api/restaurant/${restaurantId}/orders/${orderId}/available-couriers`, {headers: {
                "Authorization": `Bearer ${token}`,
            },})
            .then((res) => {
                setCouriersMap((prev) => ({ ...prev, [orderId]: res.data }));
            })
            .catch(() => {
                setCouriersMap((prev) => ({ ...prev, [orderId]: [] }));
            });
    };

    const updateOrderStatus = (orderId, newStatus) => {
        axios
            .put(
                `http://localhost:8080/api/restaurant/${restaurantId}/orders/${orderId}/status`,
                { status: newStatus },
                {
                    headers: {
                    Authorization: `Bearer ${token}`,
                    },
                },
            )
            .then((res) => {
                setOrders((prev) =>
                    prev.map((order) =>
                        order.id === orderId ? { ...order, status: res.data.status } : order
                    )
                );
            })
            .catch(console.error);
    };

    const handleConfirm = (orderId) => {
        updateOrderStatus(orderId, "CONFIRMED");
    };

    const handleReject = (orderId) => {
        updateOrderStatus(orderId, "CANCELED");
    };

    const handleAssignCourier = (orderId, courierId) => {
        axios
            .put(`http://localhost:8080/api/restaurant/${restaurantId}/orders/${orderId}/assign-courier/${courierId}`,
                null,
                {
                    headers: {
                    Authorization: `Bearer ${token}`,
                    },
                }
            )
            .then((res) => {
                setOrders((prev) =>
                    prev.map((order) =>
                        order.id === orderId ? { ...order, assignedCourier: res.data.assignedCourier } : order
                    )
                );
            })
            .catch(console.error);
    };

    return (
        <div className="restaurant-orders">
            <h2>Restaurant Orders</h2>
            {orders.map((order) => (
                <div key={order.id} className="order-card">
                    <p><strong>Order #{order.id}</strong> — Status: {order.status}</p>
                    <p>Customer Address: {order.customerAddress ? order.customerAddress : 'No address provided'}</p>
                    <p>Total: ₺{order.totalPrice?.toFixed(2)}</p>

                    {/* Courier Bilgisi */}
                    {order.courier ? (
                        <p><strong>Courier (Accepted):</strong> {order.courier.firstname} {order.courier.lastname}</p>
                    ) : order.assignedCourier ? (
                        <p><strong>Assigned Courier (Pending Acceptance):</strong> {order.assignedCourier.firstname} {order.assignedCourier.lastname}</p>
                    ) : (
                        <p><strong>No courier assigned yet.</strong></p>
                    )}

                    {/* İşlem Butonları */}
                    {order.status === "PENDING" && (
                        <>
                            <button className="confirm-button" onClick={() => handleConfirm(order.id)}>Confirm</button>
                            <button className="reject-button" onClick={() => handleReject(order.id)}>Reject</button>

                        </>
                    )}

                    {order.status === "CONFIRMED" && (
                        <div>
                            {/* 1) Not yet fetched: show the button */}
                            {!couriersMap[order.id] && (
                                <button onClick={() => fetchAvailableCouriers(order.id)}>
                                    Load Available Couriers
                                </button>
                            )}

                            {/* 2) Fetched but got something weird (not an array) */}
                            {couriersMap[order.id] &&
                                !Array.isArray(couriersMap[order.id]) && (
                                    <p>Could not load couriers. Please try again.</p>
                                )}

                            {/* 3) Fetched an empty array */}
                            {Array.isArray(couriersMap[order.id]) &&
                                couriersMap[order.id].length === 0 && (
                                    <p>No available couriers found.</p>
                                )}

                            {/* 4) Fetched a non-empty array */}
                            {Array.isArray(couriersMap[order.id]) &&
                                couriersMap[order.id].length > 0 && (
                                    <select
                                        defaultValue=""
                                        onChange={(e) => handleAssignCourier(order.id, e.target.value)}
                                    >
                                        <option value="" disabled>
                                            Assign courier
                                        </option>
                                        {couriersMap[order.id].map((c) => (
                                            <option key={c.id} value={c.id}>
                                                {c.firstname} {c.lastname}
                                            </option>
                                        ))}
                                    </select>
                                )}
                        </div>
                    )}

                </div>
            ))}
        </div>
    );
}
