import React, { useState } from "react";
import "../css/Profile.css";

const initialMenu = [
  { id: 1, name: "Food #1", price: 6 },
  { id: 2, name: "Food #2", price: 6 },
  { id: 3, name: "Food #3", price: 6 },
  { id: 4, name: "Food #4", price: 6 },
  { id: 5, name: "Food #5", price: 6 },
  { id: 6, name: "Food #6", price: 6 },
];

const Profile = () => {
  const [menu, setMenu] = useState(initialMenu);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const handleDelete = (id) => {
    setMenu(menu.filter((item) => item.id !== id));
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
  };

  const handleSave = (id) => {
    setMenu(
      menu.map((item) =>
        item.id === id ? { ...item, name: editName, price: editPrice } : item
      )
    );
    setEditingId(null);
    setEditName("");
    setEditPrice("");
  };

  const handleAdd = () => {
    setAdding(true);
    setNewName("");
    setNewPrice("");
  };

  const handleAddConfirm = () => {
    if (!newName || !newPrice) return;
    setMenu([...menu, { id: Date.now(), name: newName, price: newPrice }]);
    setAdding(false);
  };

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="restaurant-profile">
      <header className="restaurant-header">
        <h1>User Profile</h1>
        <div className="comments">💬 Show 1312 Comments</div>
      </header>

      <div className="content-wrapper">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search menu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="add-btn" onClick={handleAdd}>
            ＋
          </button>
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
              </div>
            </div>
            <div className="menu-actions">
              <button onClick={handleAddConfirm}>💾</button>
            </div>
          </div>
        )}

        <div className="menu-list">
          {filteredMenu.map((item) => (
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
                    </>
                  ) : (
                    <>
                      <div className="food-name">{item.name}</div>
                      <div className="food-price">Price: {item.price}</div>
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

export default Profile;
