// src/pages/Cart.jsx
import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import "../css/Cart.css";

const Cart = () => {
  const { cart, setCart } = useOutletContext();

  // Debug için: Cart yüklendiğinde güncel veriyi logla.
  useEffect(() => {
    console.log("Current Cart:", cart);
  }, [cart]);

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
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <span className="cart-item-name">{item.name}</span>
                <p className="cart-item-price">${item.price}</p>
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
      <button
        className="pay-btn"
        onClick={() => (window.location.href = "/payment")}
      >
        Check out
      </button>
    </div>
  );
};

export default Cart;
