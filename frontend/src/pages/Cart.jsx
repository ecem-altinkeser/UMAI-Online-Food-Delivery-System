import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import "../css/Cart.css";

const Cart = () => {
  const { cart, setCart } = useOutletContext();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")); // Kullanıcıyı localStorage'dan al
  const customerId = user?.id;
  const cartRestaurantId = cart.length > 0 ? cart[0].restaurantId : null;
  const restaurantName =
    cart.length > 0 ? cart[1].restaurantName : "Unknown Restaurant";
  console.log("User:", user); //
  console.log("Customer ID:", customerId); //
  console.log("rId: ", cartRestaurantId); //
  console.log("rName: ", restaurantName); //

  useEffect(() => {
    // Eğer kullanıcı giriş yapmamışsa, login sayfasına yönlendir
    if (!user) {
      alert("Please log in to view your cart.");
      navigate("/login"); // Login sayfasına yönlendir
    }

    // Debug için: Cart yüklendiğinde güncel veriyi logla.
    console.log("Current Cart:", cart); //
  }, [cart, user, navigate]); // user ve cart değiştiğinde effect yeniden çalışacak

  // Ürün sayısını artırma fonksiyonu
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);
  };

  // Ürün sayısını azaltma fonksiyonu
  const decreaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updatedCart);
  };

  // Sepetten ürünü kaldırma fonksiyonu
  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  // Toplam fiyat hesabı
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.discountedPrice * item.quantity,
    0
  );

  // Checkout handler using fetch
  const handleCheckout = async () => {
    if (!user) {
      alert("Please log in to proceed with the checkout.");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!cart.every((item) => item.restaurantId === cartRestaurantId)) {
      alert("All items must be from the same restaurant");
      return;
    }

    navigate("/payment-process", {
      state: { cart, restaurantId: cartRestaurantId },
    });

    /*
    try {
      if (!cart.every((item) => item.restaurantId === cartRestaurantId)) {
        alert("All items must be from the same restaurant");
        return;
      }

      const orderData = {
        customerId: customerId,
        restaurantId: cartRestaurantId,
        items: cart.map((item) => ({
          menuItemId: item.id,
          quantity: item.quantity,
        })),
      };
      console.log("customerId type:", typeof customerId); // Veri tipi kontrolü
      console.log("restaurantId type:", typeof restaurantId);/////

      setIsLoading(true);

      const response = await fetch("http://localhost:8080/payment-process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });
      
      if (!response.ok) {
        throw new Error("Server responded with an error");
      }

      const data = await response.json();
      console.log("Order created:", data);

      setCart([]);
      navigate("/payment");
    } catch (error) {
      console.error("Error creating order:", error);
      alert("Failed to create order. Please try again.");
    } finally {
      setIsLoading(false);
    }
    */
  };

  return (
    <div className="cart-container">
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <img
                src={`data:image/jpeg;base64,${item.image}`}
                alt={item.name}
              />
              <div className="cart-item-details">
                <span className="cart-item-name">{item.name}</span>
                <p className="cart-item-restaurant-name">
                  From: {restaurantName}
                </p>
                <p className="cart-item-price">
                  ${item.discountedPrice * item.quantity}
                </p>
                <div className="cart-item-quantity">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>Quantity: {item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="remove-item-btn"
              >
                Remove from Cart
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="total-price">
        <p>Total Price: ${totalPrice.toFixed(2)}</p>
      </div>
      <button className="pay-btn" onClick={handleCheckout} disabled={isLoading}>
        {isLoading ? "Processing..." : "Check out"}
      </button>
    </div>
  );
};

// SİPARİŞ OLUŞTURMA İŞLEMLERİ TAMAMEN CARTTAN PAYMENTA ALINACAK
// SİİPARİŞ OLUŞTURAN YENİ PATH BACKENDDE ŞÖYLE @PostMapping("/payment-process")

export default Cart;
