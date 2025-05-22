//import React from "react";

//const Payment = () => {
//  return (
//    <div style={{ padding: "2rem", textAlign: "center" }}>
//      <h1>💸 Pay Page</h1>
//      <p>This is a placeholder for the payment system.</p>
//    </div>
//  );
//};

//export default Payment;

// SİPARİŞ OLUŞTURMA İŞLEMLERİ TAMAMEN CARTTAN PAYMENTA ALINACAK
// SİİPARİŞ OLUŞTURAN YENİ PATH BACKENDDE ŞÖYLE @PostMapping("/payment-process")

//PAYMENT PAGE DE 2TANE BUTON OLACAK "ödemeden siparişi tamamla " ve "ödeme yap"
// sadece ödeme yap butonu ödeme bilgilerini kontrol edecek
//her iki buton da backenddeki payment process fonksiyonuna yönlendiriliyor Order ve
// paymentla ilgili tüm dtoları inceleyerek gerekli şeyler yollanacak (order için carttaki eski kod incelenebilir)

import React, { useState } from "react";
import "../css/Payment.css";
import { useLocation, useOutletContext, useNavigate } from "react-router-dom";

const Payment = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [expirationDate, setExpirationDate] = useState("");
  const [cvcCode, setCvcCode] = useState("");
  const location = useLocation();
  const { cart, restaurantId: cartRestaurantId } = location.state || {};
  const { setCart } = useOutletContext();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")); // Kullanıcıyı localStorage'dan al
  console.log(user);
  const customerId = user?.user.id;
  console.log("restaurantId: ", cartRestaurantId); //
  console.log("cusId", customerId); //

  // Handler for both buttons
  const handlePaymentProcess = async (withPayment) => {
    if (withPayment) {
      // Validate card information
      if (!cardNumber || !cardholderName || !expirationDate || !cvcCode) {
        alert("Please fill in all card details before making payment.");
        return;
      }
    }

    const paymentData = {
      customerId: customerId,
      restaurantId: cartRestaurantId,
      items: cart.map((item) => ({
        menuItemId: item.id,
        quantity: item.quantity,
      })),
      paymentDetails: withPayment
        ? {
            cardNumber,
            cardholderName,
            expirationDate,
            cvcCode,
          }
        : null,
    };

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:8080/api/order/payment-process",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(paymentData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to process payment.");
      }

      const data = await response.json();
      console.log("Payment processed:", data);

      //After succesfull order make the cart item empty
      setCart([]);
      navigate("/success");
    } catch (error) {
      console.error("Error processing payment:", error);
      alert("Payment or order failed. Please try again.");
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-cart-items">
        <h2>Your Cart:</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                <strong>{item.name}</strong> × {item.quantity} = $
                {item.discountedPrice * item.quantity}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="payment-form">
        <p>
          Fill in your card information (only required for "order and pay").
        </p>
        <label>Card Number:</label>
        <input
          type="text"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          placeholder="1234 5678 9012 3456"
        />

        <label>Cardholder Name:</label>
        <input
          type="text"
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value)}
          placeholder="John Doe"
        />

        <label>Expiration Date:</label>
        <input
          type="text"
          value={expirationDate}
          onChange={(e) => setExpirationDate(e.target.value)}
          placeholder="MM/YY"
        />

        <label>CVC Code:</label>
        <input
          type="text"
          value={cvcCode}
          onChange={(e) => setCvcCode(e.target.value)}
          placeholder="123"
        />
        <div className="payment-buttons">
          <button className="wPay" onClick={() => handlePaymentProcess(true)}>
            Order and Pay
          </button>

          <button className="woPay" onClick={() => handlePaymentProcess(false)}>
            Order without Pay
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
