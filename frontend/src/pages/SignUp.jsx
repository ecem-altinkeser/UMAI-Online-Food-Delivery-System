import React from "react";
import { Link } from "react-router-dom"; // 👈 Add at the top

const SignUp = () => {
  return (
    <div>
      <Link to="/" className="header-text">
        umai
      </Link>
      <div style={{ marginTop: "80px", textAlign: "center" }}>
        <h2>Sign-Up Page</h2>
        {/* Your login form goes here */}
      </div>
    </div>
  );
};

export default SignUp;
