import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/AdminPage.css";

const AdminPage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [couriers, setCouriers] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [allCouriers, setAllCouriers] = useState([]);
  const [allCustomers, setAllCustomers] = useState([]);
  const [discounts, setDiscounts] = useState([]);
  const [newDiscount, setNewDiscount] = useState("");
  const [cuisineName, setCuisineName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [cuisines, setCuisines] = useState([]);
  const [refundRequests, setRefundRequests] = useState([]);

  useEffect(() => {
    fetchPendingData();
    fetchAllUsers();
    fetchDiscounts();
    fetchCuisines();
    fetchRefundRequests();
  }, []);

  const fetchRefundRequests = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/refund/pending",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setRefundRequests(res.data);
    } catch (error) {
      console.error("Error fetching refund requests:", error);
    }
  };


  const fetchCuisines = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/cuisine/get-cuisine-types"
      );
      setCuisines(response.data);
    } catch (error) {
      console.error("Error fetching cuisines:", error);
    }
  };

  const handleBanToggle = async (type, id, action) => {
    try {
      await axios.put(
        `http://localhost:8080/api/admin/${type}/${id}/${action}`, null, 
         {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      fetchAllUsers(); // Refresh user list after action
    } catch (error) {
      console.error(`Error trying to ${action} ${type} with id ${id}`, error);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const [restaurantsRes, couriersRes, customersRes] = await Promise.all([
        axios.get("http://localhost:8080/api/admin/restaurants/all", config),
        axios.get("http://localhost:8080/api/admin/couriers/all", config),
        axios.get("http://localhost:8080/api/admin/customers/all", config),
      ]);

      setAllRestaurants(restaurantsRes.data);
      setAllCouriers(couriersRes.data);
      setAllCustomers(customersRes.data);
    } catch (error) {
      console.error("Error fetching all users:", error);
    }
  };


  const renderUserListCard = (entity, type) => (
    <div key={entity.id} className="admin-card">
      {type === "restaurant" && (
        <>
          <p>
            <strong>Restaurant Name:</strong> {entity.restaurantName}
          </p>
          <p>
            <strong>Address:</strong> {entity.address}
          </p>
        </>
      )}
      {type === "courier" && (
        <>
          <p>
            <strong>Name:</strong> {entity.firstname} {entity.lastname}
          </p>
          <p>
            <strong>Phone:</strong> {entity.phoneNumber}
          </p>
        </>
      )}
      {type === "customer" && (
        <>
          <p>
            <strong>Name:</strong> {entity.firstname} {entity.lastname}
          </p>
          <p>
            <strong>Email:</strong> {entity.email}
          </p>
        </>
      )}
      <div className="admin-card-buttons">
        {entity.isBanned ? (
          <button
            onClick={() => handleBanToggle(type, entity.id, "unban")}
            className="approve-btn"
          >
            Unban
          </button>
        ) : (
          <button
            onClick={() => handleBanToggle(type, entity.id, "ban")}
            className="reject-btn"
          >
            Ban
          </button>
        )}
      </div>
    </div>
  );

  const fetchPendingData = async () => {
    try {
      const token = localStorage.getItem("token");

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const [restaurantRes, courierRes] = await Promise.all([
        axios.get("http://localhost:8080/api/admin/restaurants/pending", config),
        axios.get("http://localhost:8080/api/admin/couriers/pending", config),
      ]);

      setRestaurants(restaurantRes.data);
      setCouriers(courierRes.data);
    } catch (error) {
      console.error("Error fetching pending data:", error);
    }
  };


  const handleAction = async (type, id, action) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:8080/api/admin/${type}/${id}/${action}`,
        null, // no request body
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchPendingData(); // Refresh after action
    } catch (error) {
      console.error(`Error trying to ${action} ${type} with id ${id}`, error);
    }
  };

  const handleRefundAction = async (id, action) => {
    console.log("refund action");
    try {
      await axios.put(
        `http://localhost:8080/api/refund/${action}/${id}`,
        null,
      {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
      fetchRefundRequests(); // Güncelleme sonrası yenile
    } catch (err) {
      console.error(`Failed to ${action} refund`, err);
    }
  };


  const renderEntityCard = (entity, type) => (
    <div key={entity.id} className="admin-card">
      {type === "restaurant" && (
        <>
          <p>
            <strong>Restaurant Name:</strong> {entity.restaurantName}
          </p>
          <p>
            <strong>Address:</strong> {entity.address}
          </p>
        </>
      )}
      {type === "courier" && (
        <>
          <p>
            <strong>Name:</strong> {entity.firstname} {entity.lastname}
          </p>
          <p>
            <strong>Phone:</strong> {entity.phoneNumber}
          </p>
        </>
      )}
      <div className="admin-card-buttons">
        <button
          onClick={() => handleAction(type, entity.id, "approve")}
          className="approve-btn"
        >
          Approve
        </button>
        <button
          onClick={() => handleAction(type, entity.id, "reject")}
          className="reject-btn"
        >
          Reject
        </button>
      </div>
    </div>
  );

  const fetchDiscounts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8080/api/admin/get-discounts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setDiscounts(res.data);
    } catch (error) {
      console.error("Error fetching discounts:", error);
    }
  };

  const handleCreatePromotion = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8080/api/admin/create-discount",
        {
          discountPercentage: newDiscount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setNewDiscount("");
      fetchDiscounts();
    } catch (error) {
      console.error("Error creating promotion:", error);
    }
  };

  const handlePromoAction = async (id, action) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/api/admin/discounts/${id}/${action}`,
        null, // No body, just headers
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchDiscounts();
    } catch (error) {
      console.error(`Error trying to ${action} promotion`, error);
    }
  };

  const handleDeletePromotion = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:8080/api/admin/discounts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchDiscounts();
    } catch (error) {
      console.error("Error deleting promotion:", error);
    }
  };


  const [selectedSection, setSelectedSection] = useState("pendingRestaurants");

  const renderSection = () => {
    switch (selectedSection) {
      case "pendingRestaurants":
        return (
          <div className="admin-section">
            <h3>Pending Restaurants</h3>
            {restaurants.length === 0 ? (
              <p>No pending restaurant requests.</p>
            ) : (
              restaurants.map((r) => renderEntityCard(r, "restaurant"))
            )}
          </div>
        );
      case "pendingCouriers":
        return (
          <div className="admin-section">
            <h3>Pending Couriers</h3>
            {couriers.length === 0 ? (
              <p>No pending courier requests.</p>
            ) : (
              couriers.map((c) => renderEntityCard(c, "courier"))
            )}
          </div>
        );
      case "allRestaurants":
        return (
          <div className="admin-section">
            <h3>All Restaurants</h3>
            {allRestaurants.length === 0 ? (
              <p>No restaurants found.</p>
            ) : (
              allRestaurants.map((r) => renderUserListCard(r, "restaurant"))
            )}
          </div>
        );
      case "allCouriers":
        return (
          <div className="admin-section">
            <h3>All Couriers</h3>
            {allCouriers.length === 0 ? (
              <p>No couriers found.</p>
            ) : (
              allCouriers.map((c) => renderUserListCard(c, "courier"))
            )}
          </div>
        );
      case "allCustomers":
        return (
          <div className="admin-section">
            <h3>All Customers</h3>
            {allCustomers.length === 0 ? (
              <p>No customers found.</p>
            ) : (
              allCustomers.map((cu) => renderUserListCard(cu, "customer"))
            )}
          </div>
        );
      case "discounts":
        return (
          <div className="admin-section">
            <h3>Discounts</h3>
            <h4>Add New Discount</h4>
            <div className="promotion-create">
              <input
                type="number"
                min="1"
                max="100"
                value={newDiscount}
                onChange={(e) => setNewDiscount(e.target.value)}
                placeholder="Discount %"
              />
              <button onClick={handleCreatePromotion}>Create Promotion</button>
            </div>

            <hr />

            <h4>Existing Discounts</h4>
            {discounts.length === 0 ? (
              <p>No discounts available.</p>
            ) : (
              discounts.map((promo) => (
                <div key={promo.id} className="admin-card">
                  <p>
                    <strong>Discount:</strong> {promo.discountPercentage}%
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    {promo.active ? "Active" : "Inactive"}
                  </p>
                  <div className="admin-card-buttons">
                    <button
                      onClick={() => handlePromoAction(promo.id, "activate")}
                      disabled={promo.active}
                      className="approve-btn"
                    >
                      Activate
                    </button>
                    <button
                      onClick={() => handlePromoAction(promo.id, "deactivate")}
                      disabled={!promo.active}
                      className="reject-btn"
                    >
                      Deactivate
                    </button>
                    <button
                      onClick={() => handleDeletePromotion(promo.id)}
                      className="reject-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        );
      case "cuisines":
        return (
          <div className="admin-section">
            <h3>Cuisines</h3>

            <div className="admin-cuisine-form">
              <h4>Add New Cuisine</h4>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData();
                  if (imageFile) {
                    formData.append("image", imageFile);
                  }
                  formData.append("name", cuisineName);

                  const token = localStorage.getItem("token");

                  axios
                    .post(
                      `http://localhost:8080/api/cuisine/add-cuisine`,
                      formData,
                      {
                        headers: {
                          Authorization: `Bearer ${token}`,
                          "Content-Type": "multipart/form-data", // important for image upload
                        },
                      }
                    )
                    .then((response) => {
                      setCuisines([...cuisines, response.data]);
                      setCuisineName("");
                      setImageFile(null);
                      alert("Cuisine added successfully!");
                    })
                    .catch((error) => {
                      console.error("Cuisine couldn't be added:", error);
                    });

                }}
              >
                <div>
                  <label>Cuisine Name:</label>
                  <input
                    type="text"
                    value={cuisineName}
                    onChange={(e) => setCuisineName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label>Upload Image:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files[0])}
                    required
                  />
                </div>

                <button type="submit">Add Cuisine</button>
              </form>
            </div>

            <hr />

            <h4>Existing Cuisines</h4>
            {cuisines.length === 0 ? (
              <p>No cuisines available.</p>
            ) : (
              cuisines.map((cuisine) => (
                <div key={cuisine.id} className="admin-card">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    {/* Image Preview */}
                    <img
                      src={`data:image/jpeg;base64,${cuisine.image}`}
                      alt={cuisine.name}
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                      }}
                    />

                    {/* Editable Name */}
                    <input
                      type="text"
                      value={cuisine.name}
                      onChange={(e) =>
                        setCuisines((prev) =>
                          prev.map((c) =>
                            c.id === cuisine.id
                              ? { ...c, name: e.target.value }
                              : c
                          )
                        )
                      }
                    />

                    {/* Upload New Image */}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const newFile = e.target.files[0];
                        if (newFile) {
                          setCuisines((prev) =>
                            prev.map((c) =>
                              c.id === cuisine.id
                                ? { ...c, newImageFile: newFile }
                                : c
                            )
                          );
                        }
                      }}
                    />

                    {/* Save Button (Name and/or Image) */}
                    <button
                      className="approve-btn"
                      onClick={() => {
                        const formData = new FormData();
                        formData.append("name", cuisine.name);
                        if (cuisine.newImageFile) {
                          formData.append("image", cuisine.newImageFile);
                        }
                        const token = localStorage.getItem("token");
                        axios
                          .put(
                            `http://localhost:8080/api/cuisine/edit-cuisine/${cuisine.id}`,
                            formData,
                            {
                              headers: {
                                Authorization: `Bearer ${token}`,
                                "Content-Type": "multipart/form-data", // Optional: use multipart/form-data if formData contains files
                              },
                            }
                          )
                          .then((res) => {
                            const updatedCuisine = res.data;
                            setCuisines((prev) =>
                              prev.map((c) =>
                                c.id === cuisine.id ? updatedCuisine : c
                              )
                            );
                            alert("Cuisine updated.");
                          })
                          .catch((err) =>
                            console.error("Failed to update cuisine:", err)
                          );
                      }}
                    >
                      Save Cuisine
                    </button>

                    {/* Delete Button */}
                    <button
                      className="delete-btn"
                      onClick={() => {
                        if (
                          window.confirm(
                            `Are you sure you want to delete "${cuisine.name}"?`
                          )
                        ) {
                          axios
                            .delete(
                              `http://localhost:8080/api/cuisine/delete-cuisine/${cuisine.id}`,
                              {
                                headers: {
                                  Authorization: `Bearer ${token}`,
                                },
                              }
                            )
                            .then(() => {
                              setCuisines((prev) =>
                                prev.filter((c) => c.id !== cuisine.id)
                              );
                              alert("Cuisine deleted.");
                            })
                            .catch((err) =>
                              console.error("Failed to delete cuisine:", err)
                            );
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        );
      case "refundRequests":
        return (
          <div className="admin-section">
            <h3>Refund Requests</h3>

            {refundRequests.length === 0 ? (
              <p>No refund requests available.</p>
            ) : (
              refundRequests.map((entity) => (
                <div key={entity.id} className="admin-card">
                  <p><strong>Order ID:</strong> {entity.orderId}</p>
                  <p><strong>Customer:</strong> {entity.customerName || "Anonymous"}</p>
                  <p><strong>Reason:</strong> {entity.refundText}</p>
                  <p><strong>Status:</strong> {entity.status}</p>

                  <div className="admin-card-buttons">
                    <button
                      onClick={() => handleRefundAction(entity.id, "accept")}
                      className="approve-btn"
                      disabled={entity.status === "ACCEPTED"}
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleRefundAction(entity.id, "reject")}
                      className="reject-btn"
                      disabled={entity.status === "REJECTED"}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        );

        return (
          <div className="admin-section">
            <h3>Refund Requests</h3>

            {dummyRefunds.map((entity) => (
              <div key={entity.id} className="admin-card">
                <p>
                  <strong>Order ID:</strong> {entity.orderId}
                </p>
                <p>
                  <strong>Customer ID:</strong> {entity.customerId}
                </p>
                <p>
                  <strong>Refund Reason:</strong> {entity.reason}
                </p>

                <div className="admin-card-buttons">
                  <button
                    onClick={() =>
                      handleRefundAction("refund", entity.id, "accept")
                    }
                    className="approve-btn"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() =>
                      handleRefundAction("refund", entity.id, "reject")
                    }
                    className="reject-btn"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-layout">
        <div className="admin-sidebar">
          <h2>Admin Panel</h2>
          <hr className="admin-panel-section-divider" />
          <div className="admin-tab-buttons">
            <button onClick={() => setSelectedSection("pendingRestaurants")}>
              Pending Restaurants
            </button>
            <hr className="section-divider" />
            <button onClick={() => setSelectedSection("pendingCouriers")}>
              Pending Couriers
            </button>
            <hr className="section-divider" />
            <button onClick={() => setSelectedSection("allRestaurants")}>
              All Restaurants
            </button>
            <hr className="section-divider" />
            <button onClick={() => setSelectedSection("allCouriers")}>
              All Couriers
            </button>
            <hr className="section-divider" />
            <button onClick={() => setSelectedSection("allCustomers")}>
              All Customers
            </button>
            <hr className="section-divider" />
            <button onClick={() => setSelectedSection("refundRequests")}>
              Refund Requests
            </button>
            <hr className="section-divider" />
            <button onClick={() => setSelectedSection("discounts")}>
              Discounts
            </button>
            <hr className="section-divider" />
            <button onClick={() => setSelectedSection("cuisines")}>
              Cuisines
            </button>
          </div>
        </div>
        <div className="admin-content">{renderSection()}</div>
      </div>
    </div>
  );
};

export default AdminPage;
