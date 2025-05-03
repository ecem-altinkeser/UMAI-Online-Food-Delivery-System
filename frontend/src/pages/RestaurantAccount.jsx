// src/pages/RestaurantAccount.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function RestaurantAccount({ setIsLoggedIn }) {
    const user = JSON.parse(localStorage.getItem("user"));
    const id = user.id;
    const navigate = useNavigate();

    const [form, setForm] = useState({
        firstname: "", lastname: "", address: "", phoneNumber: "", email: "", restaurantName: "", password: ""
    });
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [photoFile, setPhotoFile] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8080/api/restaurant/${id}/account`)
            .then(({ data }) => {
                setForm({
                    firstname: data.firstname,
                    lastname: data.lastname,
                    address: data.address || "",
                    phoneNumber: data.phoneNumber || "",
                    email: data.email,
                    restaurantName: data.restaurantName || ""
                });
                if (data.photoBase64) {
                    setPreview(`data:${data.photoContentType};base64,${data.photoBase64}`);
                }
            })
            .catch(console.error);
    }, [id]);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handlePhoto = e => {
        const file = e.target.files[0];
        setPhotoFile(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (password) {
            if ((password || confirmPassword) && password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }
            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
            if (!passwordRegex.test(password)) {
                alert("Password must be at least 8 characters long and include at least 1 number, 1 uppercase and 1 lowercase letter.");
                return;
            }
        }


        const payload = {
            ...form,
            ...(password ? { password } : {})
        };
        const body = new FormData();
        body.append("data", new Blob([JSON.stringify(payload)], { type: "application/json" }));
        if (photoFile) body.append("photo", photoFile);

        axios.put(`http://localhost:8080/api/restaurant/${id}/account/update`, body, {
            headers: { "Content-Type": "multipart/form-data" }
        })
            .then(() => alert("Updated!"))
            .catch(err => alert("Error: " + err.message));
    };

    const handleDelete = () => {
        if (!window.confirm("Are you sure you want to DELETE your restaurant account?")) return;
        axios
            .delete(`http://localhost:8080/api/restaurant/${id}/delete`)
            .then(() => {
                // clean up and redirect
                localStorage.removeItem("user");
                alert("Your restaurant account has been deleted.");
                navigate("/", { replace: true });
                setIsLoggedIn(false);
            })
            .catch((err) => {
                console.error("Delete failed:", err);
                alert("Could not delete account: " + err.response?.data || err.message);
            });
    };



    return (
        <div className="restaurant-account">
            <h2>Account Management</h2>
            <form onSubmit={handleSubmit}>
                <label>First Name</label>
                <input name="firstname" value={form.firstname} onChange={handleChange} />

                <label>Last Name</label>
                <input name="lastname" value={form.lastname} onChange={handleChange} />

                <label>Address</label>
                <input name="address" value={form.address} onChange={handleChange} />

                <label>Restaurant Name</label>
                <input disabled="true" name="restaurantName" value={form.restaurantName} onChange={handleChange} />

                <label>Phone</label>
                <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} />

                <label>Email</label>
                <input name="email" value={form.email} onChange={handleChange} />
                <label>Password</label>
                <div style={{ position: "relative" }}>
                    <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter new password"
                        style={{ paddingRight: "2rem" }}
                    />
                    <span
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ position: "absolute", right: 8, top: 20, cursor: "pointer", userSelect: "none" }}
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </span>
                </div>

                <label>Confirm Password</label>
                <div style={{ position: "relative" }}>
                    <input
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                        style={{ paddingRight: "2rem" }}
                    />
                    <span
                        onClick={() => setShowConfirm(!showConfirm)}
                        style={{ position: "absolute", right: 8, top: 20, cursor: "pointer", userSelect: "none" }}
                    >
                        {showConfirm ? "🙈" : "👁️"}
                    </span>
                </div>
                <label>Photo</label>
                <input type="file" accept="image/*" onChange={handlePhoto} />
                {preview && <img src={preview} alt="Preview" style={{ maxWidth: 200, margin: "10px 0" }} />}

                <button type="submit">Save Changes</button>
                <hr style={{ margin: "2em 0" }} />
            </form>
            <button
                onClick={handleDelete}
                style={{
                    background: "#c0392b",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    cursor: "pointer"
                }}
            >
                Delete Account
            </button>
        </div>
    );
}
