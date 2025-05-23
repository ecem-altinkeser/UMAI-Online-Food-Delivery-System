// src/pages/CourierOrders.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function CourierOrders() {
  const user = JSON.parse(localStorage.getItem("user"));
  const courierId = user?.user.id;
  const [available, setAvailable] = useState(false);
  const [orderRequests, setOrderRequests] = useState([]);
  const [acceptedOrders, setAcceptedOrders] = useState([]);
  const [rejectedOrders, setRejectedOrders] = useState([]);

  const token = localStorage.getItem("token");
  console.log("tokenc", token);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  // Fetch initial data
  useEffect(() => {
    if (!courierId) return;

    // Availability
    axios
      .get(`http://localhost:8080/api/courier/${courierId}/availability`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
      .then((res) => setAvailable(res.data))
      .catch(() => {});

    // Incoming requests
    axios
      .get(`http://localhost:8080/api/courier/${courierId}/order-requests`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
      .then((res) => {
        console.log("🛠 order-requests payload:", res.data);
        if (Array.isArray(res.data)) {
          setOrderRequests(res.data);
        } else {
          console.error("Expected an array, got:", res.data);
          setOrderRequests([]); // fallback to empty
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setOrderRequests([]);
      });

    // Already accepted (in case of page reload)
    axios
      .get(`http://localhost:8080/api/courier/${courierId}/orders`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
      .then((res) => {
        const all = res.data;
        setAcceptedOrders(
          all.filter((o) =>
            ["COURIER_ASSIGNED", "ON_THE_WAY"].includes(o.status)
          )
        );
        // optionally pull delivered here if needed
      })
      .catch(() => {});
  }, [courierId]);


  // Toggle availability
  const toggleAvailable = () => {
    axios
      .put(
        `http://localhost:8080/api/courier/${courierId}/availability`,
        {
          courierId,
          available: !available,
        },
        config
      )
      .then((res) => setAvailable(res.data.available))
      .catch(console.error);
  };

  // Accept / Reject handlers
  const handleAccept = (order) => {
    axios
      .put(
        `http://localhost:8080/api/courier/${courierId}/orders/${order.id}/accept`,
        null,
        config
      )
      .then((res) => {
        setAcceptedOrders([...acceptedOrders, res.data]);
        setOrderRequests(orderRequests.filter((o) => o.id !== order.id));
      })
      .catch(console.error);
  };

  const handleReject = (order) => {
    axios
      .put(
        `http://localhost:8080/api/courier/${courierId}/orders/${order.id}/reject`,
        null,
        config
      )
      .then((res) => {
        setOrderRequests(orderRequests.filter((o) => o.id !== order.id));
        setRejectedOrders([...rejectedOrders, res.data]);
      })
      .catch(console.error);
  };

  // Move to “On the way”
  const handleStartDelivery = (order) => {
    axios
      .put(
        `http://localhost:8080/api/courier/${courierId}/orders/${order.id}/on-the-way`,
        null,
        config
      )
      .then((res) => {
        setAcceptedOrders(
          acceptedOrders.map((o) => (o.id === order.id ? res.data : o))
        );
      })
      .catch((err) => {
        console.error(err);
        alert("Could not start delivery. Check console for details.");
      });
  };

  // Mark Delivered
  const handleDelivered = (order) => {
    axios
      .put(
        `http://localhost:8080/api/courier/${courierId}/orders/${order.id}/delivered`,
        null,
        config
      )
      .then((res) => {
        setAcceptedOrders(acceptedOrders.filter((o) => o.id !== order.id));
        // optionally add to delivered list
      })
      .catch(console.error);
  };

  const fmtDate = (d) => new Date(d).toLocaleString();

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Courier Dashboard</h2>
      <div>
        <strong>Availability:</strong>{" "}
        <button
          onClick={toggleAvailable}
          style={{
            backgroundColor: available ? "green" : "red",
            color: "white",
            border: "none",
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          {available ? "Go Offline" : "Go Online"}
        </button>
      </div>

      <hr />

      <section>
        <h3>Incoming Order Requests</h3>
        {orderRequests.length === 0 ? (
          <p>No new requests.</p>
        ) : (
          orderRequests.map((order) => (
            <div
              key={order.id}
              style={{
                border: "1px solid #ccc",
                margin: "8px 0",
                padding: "8px",
              }}
            >
              <p>
                <strong>Order #{order.id}</strong> from {order.restaurantName}
              </p>
              <p>Delivery to: {order.customerAddress}</p>
              <p>Requested at: {fmtDate(order.orderTime)}</p>
              <button
                style={{
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  cursor: "pointer",
                }}
                onClick={() => handleAccept(order)}
              >
                Accept
              </button>{" "}
              <button
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  cursor: "pointer",
                }}
                onClick={() => handleReject(order)}
              >
                Reject
              </button>
            </div>
          ))
        )}
      </section>

      <hr />

      <section>
        <h3>Accepted Orders</h3>
        {acceptedOrders.map((order) => (
          <div key={order.id}>
            <p>
              Order #{order.id} — Status: {order.status}
            </p>

            {/* 2) Attach it to your button */}
            {order.status === "COURIER_ASSIGNED" && (
              <button
                style={{
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  cursor: "pointer",
                }}
                onClick={() => handleStartDelivery(order)}
              >
                Start Delivery
              </button>
            )}

            {order.status === "ON_THE_WAY" && (
              <button
                style={{
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  cursor: "pointer",
                }}
                onClick={() => handleDelivered(order)}
              >
                Mark Delivered
              </button>
            )}
          </div>
        ))}
      </section>

      <hr />

      <section>
        <h3>Rejected Orders (this session)</h3>
        {rejectedOrders.length === 0 ? (
          <p>No rejections yet.</p>
        ) : (
          rejectedOrders.map((order) => (
            <div
              key={order.id}
              style={{
                border: "1px solid #f88",
                margin: "8px 0",
                padding: "8px",
              }}
            >
              <p>
                <strong>Order #{order.id}</strong> – Rejected
              </p>
              <p>Delivery to: {order.customerAddress || "—"}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
