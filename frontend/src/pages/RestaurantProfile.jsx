import React, { useState, useEffect } from "react";
import "../css/RestaurantProfile.css";
import { useGetMenuItemsByRestaurantIdQuery } from "../store"; // Assuming this hook is defined

const RestaurantProfile = () => {
  const [menu, setMenu] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newDescription, setNewDescription] = useState("");

  // Retrieve the user ID from localStorage
  const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).id : null;

  // Only call the API if the userId is available
  const { data: initialMenu, isLoading: menuLoading, isError } = userId
    ? useGetMenuItemsByRestaurantIdQuery(userId)
    : { data: [], isLoading: false, isError: false };

  useEffect(() => {
    // Fetch the menu items from the API when the component mounts and userId is available
    if (initialMenu && !menuLoading && !isError) {
      setMenu(initialMenu);
    }
  }, [initialMenu, menuLoading, isError]);
  const handleAdd = () => {
    setAdding(true);
    setNewName("");
    setNewPrice("");
    setNewCategory("");
    setNewDescription("");
  };

  const handleAddConfirm = () => {
    if (!newName || !newPrice || !newCategory || !newDescription) return;
    setMenu([
      ...menu,
      {
        id: Date.now(),
        name: newName,
        price: newPrice,
        category: newCategory,
        description: newDescription,
      },
    ]);
    setAdding(false);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
    setEditCategory(item.category);
    setEditDescription(item.description);
  };

  const handleSave = (id) => {
    setMenu(
      menu.map((item) =>
        item.id === id
          ? { ...item, name: editName, price: editPrice, category: editCategory, description: editDescription }
          : item
      )
    );
    setEditingId(null);
    setEditName("");
    setEditPrice("");
    setEditCategory("");
    setEditDescription("");
  };

  const handleDelete = (id) => {
    setMenu(menu.filter((item) => item.id !== id));
  };

  return (
    <div className="restaurant-profile">
      <header className="restaurant-header">
        <h1>Restaurant Profile</h1>
        <div className="comments">💬 Show 1312 Comments</div>
      </header>

      <div className="content-wrapper">
        <div className="search-bar">
          <input type="text" placeholder="Search menu..." />
          <button className="add-btn" onClick={handleAdd}>＋</button>
        </div>

        {adding && (
          <div className="menu-item">
            <div className="menu-info">
              <div className="avatar centered-icon">🍽️</div>
              <div className="edit-fields">
                <input
                  type="text"
                  placeholder="Food name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                />
              </div>
            </div>
            <div className="menu-actions">
              <button onClick={handleAddConfirm}>💾</button>
            </div>
          </div>
        )}

        <div className="menu-list">
          {menu.map((item) => (
            <div key={item.id} className="menu-item">
              <div className="menu-info">
                <div className="avatar centered-icon">🍽️</div>
                <div className="edit-fields">
                  {editingId === item.id ? (
                    <>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />
                      <input
                        type="number"
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                      />
                      <input
                        type="text"
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                      />
                      <input
                        type="text"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                      />
                    </>
                  ) : (
                    <>
                      <div className="food-name">{item.name}</div>
                      <div className="food-price">Price: ₺{item.price}</div>
                      <div className="food-category">Category: {item.category}</div>
                      <div className="food-description">{item.description}</div>
                    </>
                  )}
                </div>
              </div>
              <div className="menu-actions">
                {editingId === item.id ? (
                  <button onClick={() => handleSave(item.id)}>💾</button>
                ) : (
                  <>
                    <button onClick={() => handleDelete(item.id)}>🗑️</button>
                    <button onClick={() => handleEdit(item)}>✏️</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantProfile;
