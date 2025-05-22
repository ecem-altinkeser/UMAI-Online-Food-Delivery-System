// src/pages/ResetPassword.jsx
import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../css/ChangePassword.css";  // reuse same styles

export default function ResetPassword() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const token = useMemo(
    () => new URLSearchParams(search).get("token") || "",
    [search]
  );
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [showNewPassword, setShowNewPassword]       = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [tokenValid, setTokenValid] = useState(null);


  //prevent reuse of same reset token
  useEffect(() => {
    if (!token) {
      setMessage("No reset token provided.");
      setMessageType("error");
      setTokenValid(false);
      return;
    }
    fetch(`http://localhost:8080/api/central-user/validate-reset-token?token=${encodeURIComponent(token)}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(res => {
        console.log("validate-reset-token status:", res.status);
        if (res.ok) {
          setTokenValid(true);
        } else {
          // token is gone/expired → show error (or redirect)
          setMessage("This reset link is invalid or has already been used.");
          setMessageType("error");
          setTokenValid(false);
        }
      })
      .catch(() => {
        setMessage("Unable to verify reset link.");
        setMessageType("error");
        setTokenValid(false);
      }).finally(() => {
        setCheckingToken(false);
      });
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!token) {
      setMessage("No reset token provided.");
      setMessageType("error");
      return;
    }
    if (!newPassword || !confirm) {
      setMessage("Please fill in both fields.");
      setMessageType("error");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      setMessage("Password must be at least 8 characters long and include at least 1 number, 1 uppercase and 1 lowercase letter.");
      setMessageType("error");
      return;
    }


    if (newPassword !== confirm) {
      setMessage("Passwords do not match.");
      setMessageType("error");
      return;
    }

    try {
      const resp = await fetch(
        `http://localhost:8080/api/central-user/reset-password?token=${encodeURIComponent(
          token
        )}&newPassword=${encodeURIComponent(newPassword)}`,
        { method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (resp.ok) {
        setMessage("Password has been reset! Redirecting to login...");
        setMessageType("success");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        const text = await resp.text();
        setMessage(text || "Failed to reset password.");
        setMessageType("error");
      }
    } catch {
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
        <h2>Set New Password</h2>

        <form onSubmit={handleSubmit} className="change-password-form">
        <div className="password-field">
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="New Password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                />
                <span
                  className="toggle-eye"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  title={showNewPassword ? "Hide password" : "Show password"}
                >
                  {showNewPassword ? "🙈" : "👁️"}
                </span>
              </div>

              <div className="password-field">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  required
                />
                <span
                  className="toggle-eye"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  title={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </span>
              </div>
          <button
            type="submit"
            disabled={!newPassword || !confirm}
          >
            Reset Password
          </button>
        </form>

        {message && (
          <p className={`message ${messageType}`}>{message}</p>
        )}

        <p className="login-link">
          Remembered it? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
