import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/CustomerProfile.css";
import { useDeleteUserMutation, useUpdateUserMutation } from "../store";

const CustomerProfile = ({ setIsLoggedIn }) => {
  const userInfo = JSON.parse(localStorage.getItem("user"));
  const [name, setName] = useState(userInfo.firstname);
  const [surname, setSurname] = useState(userInfo.lastname);
  const [email, setEmail] = useState(userInfo.email);
  const [phone, setPhone] = useState(userInfo.phoneNumber);
  const [address, setAddress] = useState(userInfo.address || "");
  const [successMsg, setSuccessMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteUser] = useDeleteUserMutation();
  const [updateUser, { isLoading, error }] = useUpdateUserMutation();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const updatedUser = {
        id: userInfo.id,
        firstname: name,
        lastname: surname,
        email,
        password: userInfo.password,
        phoneNumber: phone,
        address,
      };

      const response = await updateUser({
        id: userInfo.id,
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
    deleteUser(userInfo.id);
    localStorage.removeItem("user");
    navigate("/", { replace: true });
    setIsLoggedIn(false);     // Uncomment if using state management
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
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your address"
        />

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
};

export default CustomerProfile;
