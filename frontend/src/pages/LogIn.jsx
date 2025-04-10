import React from "react";
import { Link, useNavigate } from "react-router-dom"; // 👈 Add at the top

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // In a real app, you'd validate login first
    setIsLoggedIn(true); // ✅ Set login to true
    navigate("/"); // Redirect to home after login
  };

  return (
    <div>
      <Link to="/" className="header-text">
        umai
      </Link>
      <div style={{ marginTop: "80px", textAlign: "center" }}>
        <h2>Login Page</h2>
        {}
        <button onClick={handleLogin}>Log In</button>
      </div>
    </div>
  );
};

export default Login;

/*
// src/pages/Login.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // In a real app, you'd validate login first
    setIsLoggedIn(true); // ✅ Set login to true
    navigate("/"); // Redirect to home after login
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Login Page</h2>
      {}
      <button onClick={handleLogin}>Log In</button>
    </div>
  );
};

export default Login;

*/
