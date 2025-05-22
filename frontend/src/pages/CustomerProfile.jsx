import React, { useState, useEffect, use } from "react";
import { useNavigate } from "react-router-dom";
import "../css/CustomerProfile.css";
import { useDeleteUserMutation, useUpdateUserMutation } from "../store";

const CustomerProfile = ({ setIsLoggedIn }) => {
  const userInfo = JSON.parse(localStorage.getItem("user"));
  console.log(userInfo.user);
  const [name, setName] = useState(userInfo.user.firstname);
  const [surname, setSurname] = useState(userInfo.user.lastname);
  const [email, setEmail] = useState(userInfo.user.email);
  const [phone, setPhone] = useState(userInfo.user.phoneNumber);
  const [address, setAddress] = useState(userInfo.user.address || "");
  const [successMsg, setSuccessMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteUser] = useDeleteUserMutation();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [updateUser, { isLoading, error }] = useUpdateUserMutation();

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const customerId = userInfo.user.id;
  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    if (!customerId) {
      console.error("No customer ID found in localStorage.");
      return;
    }
    try {
      const token = localStorage.getItem("token"); // Get JWT from storage

      const response = await fetch(
        `http://localhost:8080/api/customer/${customerId}/orders`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`, // Include JWT
          },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to fetch orders.");
      }

      const data = await response.json();
      setOrders(data);
      console.log("data", data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [customerId]);

  useEffect(() => {
    console.log("orders: ", orders);
  }, [orders]);

  // After fetching orders, fetch tip info for each order
  useEffect(() => {
    async function fetchTippedOrders() {
      const tipped = new Set();

      for (const order of orders) {
        const response = await fetch(
          `http://localhost:8080/api/order/${order.id}/tip`,
          {
            headers: {
              "Authorization": `Bearer ${token}`,
            },
          }
        );
        if (response.ok) {
          const data = await response.json();
          if (data.tipAmount > 0) {
            tipped.add(order.id);
          }
        }
      }
      setTippedOrders(tipped);
    }

    if (orders.length > 0) {
      fetchTippedOrders();
    }
  }, [orders]);


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const updatedUser = {
        id: userInfo.user.id,
        firstname: name,
        lastname: surname,
        email,
        ...(password ? { password } : {}),
        phoneNumber: phone,
        address,
      };
      console.log("userinfo id", userInfo.user.id);
      const response = await updateUser({
        id: userInfo.user.id,
        data: updatedUser,
      }).unwrap();
      console.log(response);

      localStorage.setItem("user", JSON.stringify(response));
      setSuccessMsg("Profile updated successfully ✅");
    } catch (err) {
      setSuccessMsg("Error updating profile ❌");
    }

    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleConfirmDelete = () => {
    deleteUser(userInfo.user.id);
    localStorage.removeItem("user");
    navigate("/", { replace: true });
    setIsLoggedIn(false); // Uncomment if using state management
  };

  const [selectedSection, setSelectedSection] = useState("profileSettings");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeTipOrder, setActiveTipOrder] = useState(null);
  const [activeReviewOrder, setActiveReviewOrder] = useState(null);
  const [activeRefundOrder, setActiveRefundOrder] = useState(null);
  const [tipAmounts, setTipAmounts] = useState({});
  const [reviews, setReviews] = useState({});
  const [refunds, setRefunds] = useState({});
  const [tippedOrders, setTippedOrders] = useState(new Set());
  const [reviewedOrders, setReviewedOrders] = useState(new Set());
  const [refundedOrders, setRefundedOrders] = useState(new Set());

  /*
  const handleTip = (orderId) => {
    // Handle tip logic, like showing a prompt for a tip amount
    const tipAmount = prompt("Enter tip amount for order #" + orderId);
    if (tipAmount) {
      // You can add logic to save the tip amount to the order, send it to your API, etc.
      alert(`You tipped $${tipAmount} for order #${orderId}`);
    }
  };
  

  const handleReview = (orderId) => {
    // Handle review logic, such as showing a modal or redirecting to a review page
    alert(`You are reviewing order #${orderId}`);
    // Optionally, redirect to a review page or show a review modal
  };
  */

  const handleTip = (orderId) => {
    setActiveTipOrder(orderId === activeTipOrder ? null : orderId); // Toggle

    // Clear tip input for the order
    setTipAmounts((prev) => {
      const updated = { ...prev };
      delete updated[orderId];
      return updated;
    });

    setActiveReviewOrder(null);
    setActiveRefundOrder(null);
  };

  const handleReview = (orderId) => {
    setActiveReviewOrder(orderId === activeReviewOrder ? null : orderId); // Toggle

    // Clear review input for the order
    setReviews((prev) => {
      const updated = { ...prev };
      delete updated[orderId];
      return updated;
    });

    setActiveTipOrder(null);
    setActiveRefundOrder(null);
  };

  const handleRefund = (orderId) => {
    setActiveRefundOrder(orderId === activeRefundOrder ? null : orderId); // Toggle

    // Clear refund input for the order
    setRefunds((prev) => {
      const updated = { ...prev };
      delete updated[orderId];
      return updated;
    });

    setActiveTipOrder(null);
    setActiveReviewOrder(null);
  };

  const submitTip = (orderId) => {
    const amount = parseFloat(tipAmounts[orderId]);
    if (!amount || amount <= 0) {
      alert("Please enter a valid tip amount.");
      return;
    }

    fetch("http://localhost:8080/api/order/add-tip", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ orderId, tipAmount: amount }),
    })
      .then(async (res) => {
        const text = await res.text();
        if (!res.ok) throw new Error(text || "Tip failed");

        alert(`₺${amount} tip sent for order #${orderId}`);
        setTippedOrders((prev) => new Set(prev).add(orderId));
        setActiveTipOrder(null);
      })
      .catch((err) => {
        console.error("Tip error:", err);
        alert(err.message || "Failed to send tip.");
      });
  };

  const submitReview = async (orderId) => {
    const review = reviews[orderId];
    if (!review || review.rating === 0 || review.rating == null) {
      alert("Please give a rating.");
      return;
    }

    try {
      await fetch("http://localhost:8080/api/review/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          rating: review.rating,
          comment: review.text || "",
        }),
      });

      // Yorumlandı olarak işaretle
      setReviewedOrders(new Set([...reviewedOrders, orderId]));
      setActiveReviewOrder(null);
    } catch (err) {
      // Hata olsa bile sessizce yoksay
      console.error("Review failed silently", err);
    }
  };




  const submitRefund = (orderId) => {
    const refund = refunds[orderId];
    if (!refund?.text?.trim()) {
      alert("Please enter a reason for refund.");
      return;
    }

    fetch("http://localhost:8080/api/refund/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        orderId: orderId,
        refundText: refund.text,
      }),
    })
      .then(async (res) => {
        const body = await res.text();
        if (res.status >= 200 && res.status < 300) {
          alert("Refund request submitted!");
          setRefundedOrders(new Set([...refundedOrders, orderId]));
          setActiveRefundOrder(null);
        } else {
          throw new Error(body);
        }
      })
      .catch((err) => {
        console.error("Refund error:", err);
        alert("Failed to submit refund.");
      });
  };


  const handleCancel = (orderId) => {
    // Handle order cancellation logic
    const confirmCancel = window.confirm(
      `Are you sure you want to cancel order #${orderId}?`
    );

    if (confirmCancel) {
      // API isteği ile sipariş iptali
      fetch(`http://localhost:8080/api/order/${orderId}/cancel`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            return response.text().then((text) => {
              throw new Error(text || "Order cancellation failed");
            });
          }
          return response.text();
        })
        .then((data) => {
          alert(`Order #${orderId} has been canceled.`);
          fetchOrders();
          // Başarılı iptal sonrası UI güncellemesi
          // Örneğin siparişleri yeniden yükleyebilir veya durumu güncelleyebilirsiniz
          // refreshOrders(); // Siparişleri yeniden yükleyen bir fonksiyon
        })
        .catch((error) => {
          console.error("Error canceling order:", error);
          alert(`Failed to cancel order: ${error.message}`);
        });
    }
  };

  const renderSection = () => {
    switch (selectedSection) {
      case "profileSettings":
        return (
          <div className="user-profile-container">
            <h1 className="profile-title">My Profile</h1>

            <form className="profile-form" onSubmit={handleSubmit}>
              <label>First Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your first name"
              />

              <label>Last Name</label>
              <input
                type="text"
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
                placeholder="Your last name"
              />

              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />

              <label>Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+90 555 555 5555"
              />

              <label>Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
              />

              <label>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  style={{ paddingRight: "2rem" }}
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: 8, top: 20, cursor: "pointer", userSelect: "none" }}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>

              <label>Confirm Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  style={{ paddingRight: "2rem" }}
                />
                <span
                  onClick={() => setShowConfirm(!showConfirm)}
                  style={{ position: "absolute", right: 8, top: 20, cursor: "pointer", userSelect: "none" }}
                >
                  {showConfirm ? "🙈" : "👁️"}
                </span>
              </div>

              <button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : "Save Changes"}
              </button>

              {successMsg && <div className="success-msg">{successMsg}</div>}
            </form>

            {/* Delete Account Section */}
            {confirmDelete ? (
              <div className="confirm-delete">
                <p>Are you sure you want to delete your account?</p>
                <button className="yes-btn" onClick={handleConfirmDelete}>
                  Yes
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => setConfirmDelete(false)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                className="delete-account-btn"
                onClick={() => setConfirmDelete(true)}
              >
                Delete Account
              </button>
            )}
          </div>
        );
      case "orderHistory":
        return (
          <div className="order-history-container">
            <h2>Order History</h2>
            {loading ? (
              <p>Loading...</p>
            ) : errorMessage ? (
              <p>{errorMessage}</p>
            ) : orders.length === 0 ? (
              <p>No orders found.</p>
            ) : (
              <div className="orders-container">
                {orders.map((order) => (
                  <div key={order.id} className="order-box">
                    <h4>Order #{order.id}</h4>
                    <p>Restaurant: {order.restaurant.restaurantName}</p>
                    <p>Status: {order.status}</p>
                    <p>
                      Order Time: {new Date(order.orderTime).toLocaleString()}
                    </p>
                    <h4>Item(s):</h4>
                    <ul>
                      {(order.items || []).map((item) => (
                        <li key={item.id}>
                          {item.menuItem.name} x{item.quantity} - $
                          {item.menuItem.discountedPrice}
                        </li>
                      ))}
                    </ul>
                    <h4>Total Price: ${order.totalPrice.toFixed(2)}</h4>

                    {/* Buttons */}
                    <div className="order-actions">
                      <button
                        onClick={() => handleTip(order.id)}
                        disabled={tippedOrders.has(order.id)}
                        className={`order-btn ${activeTipOrder === order.id ? "active-button" : ""
                          } ${tippedOrders.has(order.id) ? "disabled" : ""}`}
                      >
                        {tippedOrders.has(order.id) ? "Tipped" : "Tip"}
                      </button>
                      <button
                        onClick={() => {
                          //order.status  control
                          if (reviewedOrders.has(order.id)) {
                            alert(
                              "You already submitted a review for this order."
                            );
                          } else {
                            handleReview(order.id);
                          }
                        }}
                        className={`order-btn ${activeReviewOrder === order.id ? "active-button" : ""
                          } ${reviewedOrders.has(order.id) ? "disabled" : ""}`} //order.status  control  this is for cancel button
                      >
                        Review
                      </button>
                      <button onClick={() => handleCancel(order.id)}>
                        Cancel Order
                      </button>
                      <button
                        onClick={() => {
                          //order.status  control
                          if (refundedOrders.has(order.id)) {
                            alert(
                              "You already requested a refund for this order."
                            );
                          } else {
                            handleRefund(order.id);
                          }
                        }}
                        className={`order-btn ${activeRefundOrder === order.id ? "active-button" : ""
                          } ${refundedOrders.has(order.id) ? "disabled" : ""}`}
                      >
                        Refund Order
                      </button>
                    </div>

                    {/* Tip Input Box */}
                    {activeTipOrder === order.id && (
                      <div className="tip-box">
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter tip amount"
                          value={tipAmounts[order.id] || ""}
                          onChange={(e) =>
                            setTipAmounts({
                              ...tipAmounts,
                              [order.id]: e.target.value,
                            })
                          }
                        />
                        <button onClick={() => submitTip(order.id)}>
                          Submit Tip
                        </button>
                      </div>
                    )}

                    {/* Review Input Box */}
                    {activeReviewOrder === order.id && (
                      <div className="review-box">
                        <textarea
                          placeholder="Write your review..."
                          value={reviews[order.id]?.text || ""}
                          onChange={(e) =>
                            setReviews({
                              ...reviews,
                              [order.id]: {
                                ...reviews[order.id],
                                text: e.target.value,
                              },
                            })
                          }
                        />
                        <div className="star-rating">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              style={{
                                color:
                                  reviews[order.id]?.rating >= star
                                    ? "gold"
                                    : "lightgray",
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                const newRating =
                                  reviews[order.id]?.rating === star ? 0 : star; // Toggle rating
                                setReviews({
                                  ...reviews,
                                  [order.id]: {
                                    ...reviews[order.id],
                                    rating: newRating,
                                  },
                                });
                              }}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <button onClick={() => submitReview(order.id)}>
                          Submit Review
                        </button>
                      </div>
                    )}



                    {/* Refund Input Box */}
                    {activeRefundOrder === order.id && (
                      <div className="refund-box">
                        <textarea
                          placeholder="Write your refund reason..."
                          value={refunds[order.id]?.text || ""}
                          onChange={(e) =>
                            setRefunds({
                              ...refunds,
                              [order.id]: {
                                ...refunds[order.id],
                                text: e.target.value,
                              },
                            })
                          }
                        />
                        <button onClick={() => submitRefund(order.id)}>
                          Submit Request
                        </button>
                      </div>
                    )}

                    <hr />
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="customer-page">
      <div className="customer-layout">
        <div className="customer-sidebar">
          <h2>Customer Panel</h2>
          <hr className="customer-panel-section-divider" />
          <div className="customer-tab-buttons">
            <button onClick={() => setSelectedSection("profileSettings")}>
              Profile Settings
            </button>
            <hr className="section-divider" />
            <button onClick={() => setSelectedSection("orderHistory")}>
              Order History
            </button>
          </div>
        </div>

        <div className="customer-content">{renderSection()}</div>
      </div>
    </div>
  );
};

export default CustomerProfile;
