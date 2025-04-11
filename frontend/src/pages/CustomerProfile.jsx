import React, { useState } from "react";
import "../css/CustomerProfile.css";

const Profile = () => {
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

        <label>New Password</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          <button
            type="button"
            className="show-password-btn"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <label>Confirm Password</label>
        <input
          type={showPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="••••••••"
        />

        <label>Addresses</label>
        {addresses.map((addr, index) => (
          <input
            key={index}
            type="text"
            value={addr}
            onChange={(e) => handleAddressChange(index, e.target.value)}
            placeholder={`Address ${index + 1}`}
          />
        ))}
        <div className="add-address-section">
          <input
            type="text"
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
            placeholder="Add new address"
          />
          <button type="button" onClick={handleAddAddress}>
            ＋ Add Address
          </button>
        </div>

        <button type="submit">Save Changes</button>

        {successMsg && <div className="success-msg">{successMsg}</div>}
      </form>
    </div>
  );
};

export default Profile;
