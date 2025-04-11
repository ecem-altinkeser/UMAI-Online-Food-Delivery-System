import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/SignUp.css";
import { registerUser } from "../store";
import { useDispatch } from "react-redux";

const SignUp = () => {
  const [selectedRole, setSelectedRole] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [pNumber, setPNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmationPassword, setConfirmationPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [restaurantName, setRestaurantName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setMessage(""); // clear any messages
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password || !confirmationPassword) {
      setMessage("Passwords cannot be empty!");
      setMessageType("error");
      return;
    }
    if (password !== confirmationPassword) {
      setMessage("Passwords do not match!");
      setMessageType("error");
      return;
    }
    
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      setMessage("Password must be at least 8 characters long and include at least 1 number, 1 uppercase and 1 lowercase letter.");
      setMessageType("error");
      return;
    }
    
    const userData = {
      role: selectedRole,
      firstname: firstName,
      lastname: lastName,
      phoneNumber: pNumber,
      email,
      password
    };

    if (selectedRole == "RESTAURANT") {
      userData.restaurantName = restaurantName;
      userData.address = address;
    }

    if (selectedRole == "COURIER") {
      userData.vehicleType = vehicleType;
    }

    const response = await dispatch(registerUser(userData));

    if (response.type === "user/register/fulfilled") {
      setMessageType('success');
      setMessage("Acoount is created!");
      navigate('/login');
    } else {
      setMessageType('error');
      setMessage("An error occured. Please try again.");
    }
  };

  return (
    <div className="signup-container">
      <Link to="/" className="header-text">
        umai
      </Link>

      <div className="signup-box">
        <h2>Create Account</h2>
        
        <div className="role-selection">
          {["CUSTOMER", "RESTAURANT", "COURIER"].map((role) => (
            <div
              key={role}
              className={`role-box ${selectedRole === role ? "selected" : ""}`}
              onClick={() => handleRoleSelect(role)}
            >
              {role}
            </div>
          ))}
        </div>


        <form onSubmit={handleSubmit} className="signup-form">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={pNumber}
            onChange={(e) => setPNumber(e.target.value)}
            required
          />
          {selectedRole == "RESTAURANT" && (
            <>
              <input
                type="text"
                placeholder="Restaurant Name"
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </>
          )}

          {selectedRole == "COURIER" && (
            <>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                required
              >
                <option value="">Select vehicle type</option>
                <option value="Motorcycle">Motorcycle</option>
                <option value="Automobile">Automobile</option>
              </select>
            </>
          )}

          {/* <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmationPassword}
            onChange={(e) => setConfirmationPassword(e.target.value)}
            required
          /> */}

          {/* Password Input with Toggle */}
          <div className="password-wrapper">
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

          {/* Confirm Password Input with Toggle */}
          <div className="password-wrapper">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmationPassword}
              onChange={(e) => setConfirmationPassword(e.target.value)}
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
            disabled={
              !selectedRole ||
              !firstName ||
              !lastName ||
              !pNumber ||
              !email ||
              !password ||
              !confirmationPassword ||
              (selectedRole == "RESTAURANT" && ((!restaurantName || !address))) ||
              (selectedRole == "COURIER" && !vehicleType)
            }
          >
            Create Account
          </button>
          {message && <p className={`message ${messageType}`}>{message}</p>}
        </form>

        <p className="login-link">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;

/*

create me image. in this image there are foods that look like toy . pizza, hamburger, donuts etc.  with purple color add more food to this image multiple pizzas, multiple hamburgers etc. like pool full of balls  which child play make all the things purple. make the format 16:9
*/