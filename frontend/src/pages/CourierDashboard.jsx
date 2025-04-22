// src/pages/CourierDashboard.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import CourierSidebar from "../components/CourierSidebar";
import "../css/CourierDashboard.css";

export default function CourierDashboard() {
  return (
    <div className="courier-dashboard">
      <CourierSidebar />
      <div className="courier-content">
        <Outlet />
      </div>
    </div>
  );
}
