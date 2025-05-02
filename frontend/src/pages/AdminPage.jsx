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

  useEffect(() => {
    fetchPendingData();
    fetchAllUsers();
    fetchDiscounts();
  }, []);

  const handleBanToggle = async (type, id, action) => {
    try {
      await axios.put(
        `http://localhost:8080/api/admin/${type}/${id}/${action}`
      );
      fetchAllUsers(); // Refresh user list after action
    } catch (error) {
      console.error(`Error trying to ${action} ${type} with id ${id}`, error);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const [restaurantsRes, couriersRes, customersRes] = await Promise.all([
        axios.get("http://localhost:8080/api/admin/restaurants/all"),
        axios.get("http://localhost:8080/api/admin/couriers/all"),
        axios.get("http://localhost:8080/api/admin/customers/all"),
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
      const [restaurantRes, courierRes] = await Promise.all([
        axios.get("http://localhost:8080/api/admin/restaurants/pending"),
        axios.get("http://localhost:8080/api/admin/couriers/pending"),
      ]);
      setRestaurants(restaurantRes.data);
      setCouriers(courierRes.data);
    } catch (error) {
      console.error("Error fetching pending data:", error);
    }
  };

  const handleAction = async (type, id, action) => {
    try {
      await axios.put(
        `http://localhost:8080/api/admin/${type}/${id}/${action}`
      );
      fetchPendingData(); // Refresh after action
    } catch (error) {
      console.error(`Error trying to ${action} ${type} with id ${id}`, error);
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
            <strong>Name:</strong> {entity.firstName} {entity.lastName}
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
      const res = await axios.get(
        "http://localhost:8080/api/admin/get-discounts"
      );
      setDiscounts(res.data);
    } catch (error) {
      console.error("Error fetching discounts:", error);
    }
  };

  const handleCreatePromotion = async () => {
    try {
      await axios.post("http://localhost:8080/api/admin/create-discount", {
        discountPercentage: newDiscount,
      });
      setNewDiscount("");
      fetchDiscounts();
    } catch (error) {
      console.error("Error creating promotion:", error);
    }
  };

  const handlePromoAction = async (id, action) => {
    try {
      await axios.put(
        `http://localhost:8080/api/admin/discounts/${id}/${action}`
      );
      fetchDiscounts();
    } catch (error) {
      console.error(`Error trying to ${action} promotion`, error);
    }
  };

  const handleDeletePromotion = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/admin/discounts/${id}`);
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
            <button onClick={() => setSelectedSection("discounts")}>
              Discounts
            </button>
          </div>
        </div>

        <div className="admin-content">{renderSection()}</div>
      </div>
    </div>
  );
};

export default AdminPage;
