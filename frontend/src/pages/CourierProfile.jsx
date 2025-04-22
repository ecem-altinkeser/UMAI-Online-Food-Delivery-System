// src/pages/CourierProfile.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/CourierProfile.css";

export default function CourierProfile({ setIsLoggedIn }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const [firstname, setFirstname] = useState(user.firstname);
  const [lastname, setLastname]   = useState(user.lastname);
  const [email, setEmail]         = useState(user.email);
  const [phone, setPhone]         = useState(user.phoneNumber);
  const [vehicle, setVehicle]     = useState(user.vehicleType);
  const [successMsg, setSuccessMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    const payload = {
      id: user.id,
      firstname,
      lastname,
      email,
      phoneNumber: phone,
      vehicleType: vehicle
    };

    try {
      const resp = await fetch(
        "http://localhost:8080/api/courier/update",
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );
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
    try {
      const resp = await fetch(
        `http://localhost:8080/api/courier/${user.id}`,
        { method: "DELETE" }
      );
      if (!resp.ok) throw new Error(await resp.text());
      // on success:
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
          onChange={e => setFirstname(e.target.value)}
        />

        <label>Last Name</label>
        <input
          type="text"
          value={lastname}
          onChange={e => setLastname(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <label>Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />

        <label>Vehicle Type</label>
        <input
          type="text"
          value={vehicle}
          //onChange={e => setVehicle(e.target.value)}
          readOnly
        />

        <button type="submit">
          Save Changes
        </button>

        {successMsg && (
          <div className="success-msg">{successMsg}</div>
        )}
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