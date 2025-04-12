import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/CustomerProfile.css";

const CustomerProfile = ({ setIsLoggedIn }) => {
  const [name, setName] = useState("John");
  const [surname, setSurname] = useState("Doe");
  const [email, setEmail] = useState("john@example.com");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("+90 555 555 5555");
  const [addresses, setAddresses] = useState(["123 Main St"]);
  const [newAddress, setNewAddress] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setSuccessMsg("Passwords do not match ❌");
      setTimeout(() => setSuccessMsg(""), 3000);
      return;
    }
    setSuccessMsg("Profile updated successfully ✅");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleAddAddress = () => {
    if (newAddress.trim() !== "") {
      setAddresses([...addresses, newAddress]);
      setNewAddress("");
    }
  };

  const handleAddressChange = (index, value) => {
    const updated = [...addresses];
    updated[index] = value;
    setAddresses(updated);
  };

  const handleConfirmDelete = () => {
    // Clear login state here if needed
    // Example: setLoggedIn(false); (if using context or state)
    navigate("/", { replace: true });
    setIsLoggedIn(false);
  };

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

        {newAddress !== null && (
          <input
            type="text"
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
            placeholder="Enter your address"
            className="new-address-input"
          />
        )}

        <div className="add-address-section">
          <button
            type="button"
            onClick={() => {
              if (newAddress === null) {
                setNewAddress(addresses[0] || "");
              } else {
                setNewAddress(null);
              }
            }}
          >
            {newAddress === null
              ? addresses[0]
                ? "✎ Edit Address"
                : "＋ Add Address"
              : "－ Cancel"}
          </button>

          {/* Show Remove Address button only when there is a saved address */}
          {addresses[0] &&
            addresses[0].trim() !== "" &&
            newAddress === null && (
              <button
                type="button"
                onClick={() => {
                  setAddresses([]); // Remove the saved address
                }}
                className="remove-address-btn"
              >
                Remove Address
              </button>
            )}

          {newAddress !== null && (
            <button
              type="button"
              onClick={() => {
                if (newAddress.trim()) {
                  setAddresses([newAddress.trim()]); // Save the new address
                }
                setNewAddress(null);
              }}
            >
              Save Address
            </button>
          )}
        </div>

        {addresses[0] && addresses[0].trim() !== "" && newAddress === null && (
          <div className="saved-address">
            <strong>Saved:</strong> {addresses[0]}
          </div>
        )}

        <button type="submit">Save Changes</button>

        {successMsg && <div className="success-msg">{successMsg}</div>}
      </form>

      {/* Delete Account Confirmation Section */}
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
};

export default CustomerProfile;
