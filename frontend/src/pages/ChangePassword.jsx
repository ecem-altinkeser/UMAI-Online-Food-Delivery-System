import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/ChangePassword.css";
import { useDispatch } from "react-redux";
import { updateUser } from "../store";

const ChangePassword = () => {
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !currentPassword || !newPassword) {
      setMessage("Please fill in all fields!");
      setMessageType("error");
      return;
    }
    if (currentPassword === newPassword) {
      setMessage("New password cannot be the same as the old one!");
      setMessageType("error");
      return;
    }
    const response = await dispatch(updateUser({
      email,
      password: currentPassword,
      newPassword
    }));
    if (response.type === "user/update/fulfilled") {
      setMessage("Password has been changed.");
      setMessageType("success");
      navigate('/login');
    } else {
      setMessage("Wrong password or email!");
      setMessageType("error");
  }

  };

  return (
    <div className="change-password-container">
      <Link to="/" className="header-text">
        umai
      </Link>

      <div className="change-password-box">
        <h2>Change Password</h2>

        <form onSubmit={handleSubmit} className="change-password-form">
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={!email || !currentPassword || !newPassword}
          >
            Change Password
          </button>
          {message && <p className={`message ${messageType}`}>{message}</p>}
        </form>
        <p className="login-link">
          Remembered your password? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default ChangePassword;