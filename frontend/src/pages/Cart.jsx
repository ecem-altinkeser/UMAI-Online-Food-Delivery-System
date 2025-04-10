import React from "react";
import { useOutletContext } from "react-router-dom";
import "../css/Cart.css"; // Import the CSS file

const Cart = () => {
  const { cart, setCart } = useOutletContext();

  // Function to increase the quantity of an item
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);
  };

  // Function to decrease the quantity of an item
  const decreaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updatedCart);
  };

  // Function to remove an item from the cart
  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  // Calculate total price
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