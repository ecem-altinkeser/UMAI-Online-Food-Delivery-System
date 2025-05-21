// src/components/CourierSidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "../css/CourierSidebar.css";

export default function CourierSidebar() {
  return (
    <nav className="courier-sidebar">
      <ul>
        <li>
          <NavLink
            to="/courier/profile"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            My Profile
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/courier/orders"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Active Orders
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/courier/tips"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            My Tips
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/courier/previous"

            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Previous Orders
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
