import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/AdminPage.css";

const AdminPage = () => {
	const [restaurants, setRestaurants] = useState([]);
	const [couriers, setCouriers] = useState([]);
	const [allRestaurants, setAllRestaurants] = useState([]);
	const [allCouriers, setAllCouriers] = useState([]);
	const [allCustomers, setAllCustomers] = useState([]);


	useEffect(() => {
		fetchPendingData();
		fetchAllUsers();
	}, []);

	const handleBanToggle = async (type, id, action) => {
		try {
		  await axios.put(`http://localhost:8080/api/admin/${type}/${id}/${action}`);
		  fetchAllUsers(); // Refresh user list after action
		} catch (error) {
		  console.error(`Error trying to ${action} ${type} with id ${id}`, error);
		}
	};

	const fetchAllUsers = async () => {
		try {
		  const [restaurantsRes, couriersRes, customersRes] = await Promise.all([
			axios.get("http://localhost:8080/api/admin/restaurants/all"),
			axios.get("http://localhost:8080/api/admin/couriers/all"),
			axios.get("http://localhost:8080/api/admin/customers/all"),
		  ]);
		  setAllRestaurants(restaurantsRes.data);
		  setAllCouriers(couriersRes.data);
		  setAllCustomers(customersRes.data);
		} catch (error) {
		  console.error("Error fetching all users:", error);
		}
	};
	  
	const renderUserListCard = (entity, type) => (
		<div key={entity.id} className="admin-card">
		  {type === "restaurant" && (
			<>
			  <p><strong>Restaurant Name:</strong> {entity.restaurantName}</p>
			  <p><strong>Address:</strong> {entity.address}</p>
			</>
		  )}
		  {type === "courier" && (
			<>
			  <p><strong>Name:</strong> {entity.firstname} {entity.lastname}</p>
			  <p><strong>Phone:</strong> {entity.phoneNumber}</p>
			</>
		  )}
		  {type === "customer" && (
			<>
			  <p><strong>Name:</strong> {entity.firstname} {entity.lastname}</p>
			  <p><strong>Email:</strong> {entity.email}</p>
			</>
		  )}
		  <div className="admin-card-buttons">
			{entity.isBanned ? (
				<button
				onClick={() => handleBanToggle(type, entity.id, "unban")}
				className="approve-btn"
				>
				Unban
				</button>
			) : (
				<button
				onClick={() => handleBanToggle(type, entity.id, "ban")}
				className="reject-btn"
				>
				Ban
				</button>
			)}
			</div>
		</div>
	);
	
	const fetchPendingData = async () => {
		try {
			const [restaurantRes, courierRes] = await Promise.all([
			axios.get("http://localhost:8080/api/admin/restaurants/pending"),
			axios.get("http://localhost:8080/api/admin/couriers/pending"),
			]);
			setRestaurants(restaurantRes.data);
			setCouriers(courierRes.data);
		} catch (error) {
			console.error("Error fetching pending data:", error);
		}
	};

	const handleAction = async (type, id, action) => {
		try {
			await axios.put(`http://localhost:8080/api/admin/${type}/${id}/${action}`);
			fetchPendingData(); // Refresh after action
		} catch (error) {
			console.error(`Error trying to ${action} ${type} with id ${id}`, error);
		}
	};

	const renderEntityCard = (entity, type) => (
		<div key={entity.id} className="admin-card">
			{type === "restaurant" && (
			<>
				<p><strong>Restaurant Name:</strong> {entity.restaurantName}</p>
				<p><strong>Address:</strong> {entity.address}</p>
			</>
			)}
			{type === "courier" && (
			<>
				<p><strong>Name:</strong> {entity.firstName} {entity.lastName}</p>
				<p><strong>Phone:</strong> {entity.phoneNumber}</p>
			</>
			)}
			<div className="admin-card-buttons">
			<button onClick={() => handleAction(type, entity.id, "approve")} className="approve-btn">Approve</button>
			<button onClick={() => handleAction(type, entity.id, "reject")} className="reject-btn">Reject</button>
			</div>
		</div>
	);
  

	return (
		<div className="admin-page">
			<h2>Admin Panel - Registration Requests</h2>

			<div className="admin-section">
			<h3>Pending Restaurants</h3>
			{restaurants.length === 0 ? (
				<p>No pending restaurant requests.</p>
			) : (
				restaurants.map((r) => renderEntityCard(r, "restaurant"))
			)}
			</div>

			<div className="admin-section">
			<h3>Pending Couriers</h3>
			{couriers.length === 0 ? (
				<p>No pending courier requests.</p>
			) : (
				couriers.map((c) => renderEntityCard(c, "courier"))
			)}
			</div>
			<div className="admin-section">
				<h3>All Restaurants</h3>
				{allRestaurants.length === 0 ? (
					<p>No restaurants found.</p>
				) : (
					allRestaurants.map((r) => renderUserListCard(r, "restaurant"))
				)}
			</div>

			<div className="admin-section">
				<h3>All Couriers</h3>
				{allCouriers.length === 0 ? (
					<p>No couriers found.</p>
				) : (
					allCouriers.map((c) => renderUserListCard(c, "courier"))
				)}
			</div>

			<div className="admin-section">
				<h3>All Customers</h3>
				{allCustomers.length === 0 ? (
					<p>No customers found.</p>
				) : (
					allCustomers.map((cu) => renderUserListCard(cu, "customer"))
				)}
			</div>
		</div>
	);
};

export default AdminPage;