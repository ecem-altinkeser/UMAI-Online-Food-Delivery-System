import React from "react";
import { NavLink } from "react-router-dom";
import "../css/RestaurantSidebar.css";

export default function RestaurantSidebar() {
    return (
        <nav className="restaurant-sidebar">
            <ul>
                <li>
                    <NavLink
                        to="/restaurant/profile"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Menu Management
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/restaurant/account"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Account Management
                    </NavLink>
                </li>
                
                <li>
                    <NavLink
                        to="/restaurant/orders"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Orders
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}
