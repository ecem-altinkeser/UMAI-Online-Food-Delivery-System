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
      setMessage("Success!");
      setMessageType("success");
      setIsLoggedIn(true); // Set login to true
      navigate("/"); // Redirect to home after login
    } else {
      setMessage("Wrong email or password!");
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
