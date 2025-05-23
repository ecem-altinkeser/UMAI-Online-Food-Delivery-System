import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/RestaurantProfile.css";

// Backend URL'lerinizi belirleyin, artık Menü işlemleri için
const API_BASE_URL = "http://localhost:8080/api/menu-items";
// Sabit restaurantId; dinamik hale getirmek isterseniz uygun şekilde düzenleyin.
const restaurant = JSON.parse(localStorage.getItem("user"));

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
  const [imageFile, setImageFile] = useState(null);
  const [cuisineTypes, setCuisineTypes] = useState([]);
  // Sayfa yüklendiğinde ilgili restoranın menü öğelerini veritabanından çekelim
  useEffect(() => {
    const RESTAURANT_ID = restaurant?.user.id;
    axios
      .get(`${API_BASE_URL}/list?restaurantId=${RESTAURANT_ID}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        setMenu(response.data);
      })
      .catch((error) => {
        console.error("Menü verileri alınırken hata oluştu:", error);
      });
  }, [restaurant]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/cuisine/get-cuisine-types")
      .then((response) => {
        setCuisineTypes(response.data);
      })
      .catch((error) => {
        console.error("Error while fetching cuisine types.");
      });
  }, []);

  // Yeni menü eklemek için POST isteği (endpoint: /add-menu-item)
  const handleAddConfirm = () => {
    if (!newName || !newPrice || !newCategory || !newDescription)
      return;
    const formData = new FormData();
    formData.append("name", newName);
    formData.append("price", parseFloat(newPrice));
    formData.append("category", newCategory);
    formData.append("description", newDescription);
    formData.append("restaurantId", restaurant.user.id);

    // Check if an image file is provided, append it
    if (imageFile) {
      formData.append("image", imageFile);
    }
    axios
      .post(`${API_BASE_URL}/add-menu-item`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`, // Add JWT token
          "Content-Type": "multipart/form-data" // Required for FormData
        }
      })
      .then((response) => {
        setMenu([...menu, response.data]);
        setAdding(false);
        // Gerekirse form alanlarını temizleyin
        setNewName("");
        setNewPrice("");
        setNewCategory("");
        setNewDescription("");
      })
      .catch((error) => {
        console.error("Menü eklenemedi:", error);
      });
  };

  // Düzenleme moduna geçmek için ilgili menü öğesini state'e aktarır.
  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
    setEditCategory(item.category);
    setEditDescription(item.description);
  };

  // Düzenlenen menü öğesini backend'e PUT isteği ile gönderir.
  const handleSave = (id) => {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("name", editName);
    formData.append("price", parseFloat(editPrice));
    formData.append("category", editCategory);
    formData.append("description", editDescription);

    // Check if an image file is provided, append it
    if (imageFile) {
      formData.append("image", imageFile);
    }
    axios
      .put(`${API_BASE_URL}/update`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        const updatedItem = response.data;
        setMenu(menu.map((item) => (item.id === id ? updatedItem : item)));
        setEditingId(null);
        setEditName("");
        setEditPrice("");
        setEditCategory("");
        setEditDescription("");
      })
      .catch((error) => {
        console.error("Güncelleme yapılamadı:", error);
      });
  };

  // Menü öğesini backend'den silmek için DELETE isteği (endpoint: /delete/{id})
  const handleDelete = (id) => {
    axios
      .delete(`${API_BASE_URL}/delete/${id}`)
      .then(() => {
        setMenu(menu.filter((item) => item.id !== id));
      })
      .catch((error) => {
        console.error("Silme hatası:", error);
      });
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
          <button className="add-btn" onClick={() => setAdding(true)}>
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
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                >
                  <option value="" disabled hidden>
                    Select category
                  </option>
                  {cuisineTypes.map((type) => (
                    <option key={type.id} value={type.name}>
                      {type.name.charAt(0) + type.name.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Description"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  required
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
                      <select
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                      >
                        <option value="" disabled hidden>
                          Select category
                        </option>
                        {cuisineTypes.map((type) => (
                          <option key={type.id} value={type.name}>
                            {type.name.charAt(0) +
                              type.name.slice(1).toLowerCase()}
                          </option>
                        ))}
                      </select>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImageFile(e.target.files[0])}
                        required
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
                      <div className="food-price">
                        Price: ₺{item.discountedPrice}
                      </div>
                      <div className="food-category">
                        Category: {item.category}
                      </div>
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
//restaurant gelen orderı confirm iptal edebilir veya kurye atayabilir
//bu order statuslere göre kontrol edilecek NOT RESTAURANT KURYE ATATIDIĞINDA
// LOOKING_FOR_COURIER STATUSU YOLLANACAK .COURIER_REJECTED ve COURIER_ASSIGNED statusleri kurye veriyor burayla ilgisi yok

/*BACKENDDEKİ STATUS DEĞİŞİMLERİ
 private boolean isValidStatusTransition(String currentStatus, String newStatus) {
        // Define valid transitions based on your business logic
        //LOOKING FOR COURUIER STATUSU KURYE ATA BUTONUNA TIKLAYINCA OLUR SIPARISI KURYE ATANDI STATUSUNU VEREN KURYEDIR 
        switch (currentStatus) {
            case "PENDING":
                return newStatus.equals("CONFIRMED") || newStatus.equals("CANCELED");
            case "CONFIRMED":
                return newStatus.equals("LOOKING_FOR_COURIER") || newStatus.equals("CANCELED");
            case "COURIER_REJECTED":
                return newStatus.equals("LOOKING_FOR_COURIER") || newStatus.equals("CANCELED");
            case "COURIER_ASSIGNED":
                return newStatus.equals("PREPARING") ;
            case "PREPARING":
                return newStatus.equals("READY_FOR_PICKUP");
            case "READY_FOR_PICKUP":
                return newStatus.equals("ON_THE_WAY");
            default:
                System.out.println(String.format("Invalid transition: current status: %s", currentStatus));
                return false; // Invalid transition */
