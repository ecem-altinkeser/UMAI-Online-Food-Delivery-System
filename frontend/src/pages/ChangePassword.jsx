import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/ChangePassword.css";
import { useDispatch } from "react-redux";
import { updateUser } from "../store";

const ChangePassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setMessage("Please fill in all fields!");
      setMessageType("error");
      return;
    }

    if(!/\S+@\S+\.\S+/.test(email)) {
      setMessage("Please enter a valid email address!");
      setMessageType("error");
      return;
    }
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:8080/api/central-user/forgot-password?email=${encodeURIComponent(email)}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok ) {
        setMessage("If that email exists, you’ll receive a reset link shortly.");
        setMessageType("success");
      } else {
        const text = await resp.text();
        setMessage(text || "Something went wrong.");
        setMessageType("error");
      }
    } catch (err) {
      setMessage("Network error. Please try again.");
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
          <button
            type="submit"
            disabled={!email}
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