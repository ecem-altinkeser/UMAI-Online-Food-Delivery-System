import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import "../css/LogIn.css";
import { fetchUser } from "../store";

const Login = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    const response = await dispatch(fetchUser({ email, password }));
    if (response.type === "user/fetch/fulfilled") {
      // 1) Pull out the user object from the fulfilled action
      const user = response.payload;

      // 2) Persist them in localStorage so other pages can read role, id, etc.
      localStorage.setItem("user", JSON.stringify(user));

      setMessage("Success!");
      setMessageType("success");
      setIsLoggedIn(true);

      // 3) Redirect based on role
      switch (user.role) {
        case "COURIER":
          navigate("/courier/profile");
          break;
        case "RESTAURANT":
          navigate("/restaurant/profile");
          break;
        case "CUSTOMER":
          navigate("/");
          break;
        case "ADMIN":
          navigate("/admin-profile");
          break;
        default:
          navigate("/");
      }
    } else {
      const errorMessage = response.payload || "Wrong email or password!";
      setMessage(errorMessage);
      setMessageType("error");
    }
  };

  return (
    <div className="login-container">
      <Link to="/" className="header-text">
        umai
      </Link>
      <div className="login-box">
        <h2>Log in</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-eye"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          <button
            type="submit"
            onClick={handleLogin}
            disabled={!email || !password}
          >
            Log In
          </button>
          {message && <div className={`message ${messageType}`}>{message}</div>}
        </form>
        <div className="links">
          <Link to="/signup">Create Account</Link>
          <Link to="/change-password">Change Password</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
