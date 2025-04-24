import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import RestaurantSidebar from "../components/RestaurantSidebar";
import "../css/RestaurantDashboard.css";

export default function RestaurantDashboard() {
    return (
        <div className="restaurant-dashboard">
            <RestaurantSidebar />
            <div className="restaurant-content">
                <Outlet />
            </div>
        </div>
    );
}
