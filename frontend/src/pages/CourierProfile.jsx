// src/pages/CourierProfile.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/CourierProfile.css";

export default function CourierProfile({ setIsLoggedIn }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const [firstname, setFirstname] = useState(user.user.firstname);
  const [lastname, setLastname] = useState(user.user.lastname);
  const [email, setEmail] = useState(user.user.email);
  const [phone, setPhone] = useState(user.user.phoneNumber);
  const [vehicle, setVehicle] = useState(user.user.vehicleType);
  const [successMsg, setSuccessMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deliveredOrders, setDeliveredOrders] = useState([]);
  const [totalTip, setTotalTip] = useState(0);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      id: user.user.id,
      firstname,
      lastname,
      email,
      phoneNumber: phone,
      vehicleType: vehicle,
      ...(password ? { password } : {})
    };
    if (password) {
      if ((password || confirmPassword) && password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
      if (!passwordRegex.test(password)) {
        alert("Password must be at least 8 characters long and include at least 1 number, 1 uppercase and 1 lowercase letter.");
        return;
      }
    }

    const token = localStorage.getItem("token");

    try {
      const resp = await fetch("http://localhost:8080/api/courier/update", {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) throw new Error(await resp.text());
      const updated = await resp.json();
      localStorage.setItem("user", JSON.stringify(updated));
      setSuccessMsg("Profile updated successfully ✅");
    } catch (err) {
      console.error(err);
      setSuccessMsg("Error updating profile ❌");
    }
    setTimeout(() => setSuccessMsg(""), 3000);
    };

    const handleConfirmDelete = async () => {
      const token = localStorage.getItem("token");
      try {
        const resp = await fetch(`http://localhost:8080/api/courier/${user.user.id}`, {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (!resp.ok) throw new Error(await resp.text());
        localStorage.removeItem("user");
        setIsLoggedIn(false);
        navigate("/", { replace: true });
      } catch (err) {
        console.error("Delete failed", err);
        alert("Failed to delete account");
      }
    };


  return (
    <div className="courier-profile-container">
      <h1 className="profile-title">My Profile</h1>

      <form className="profile-form" onSubmit={handleSubmit}>
        <label>First Name</label>
        <input
          type="text"
          value={firstname}
          onChange={(e) => setFirstname(e.target.value)}
        />

        <label>Last Name</label>
        <input
          type="text"
          value={lastname}
          onChange={(e) => setLastname(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label>Vehicle Type</label>
        <input type="text" value={vehicle} readOnly />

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

        <button type="submit">Save Changes</button>
        {successMsg && <div className="success-msg">{successMsg}</div>}
      </form>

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
}
