import React, { useState } from "react";
import mainbg from "./New folder/mainbg.jpg"

export default function Cart({ cart }) {
  const [cartItems, setCartItems] = useState(
    cart.map(item => ({ ...item, quantity: 1 })) // initialize quantity
  );
  const [paymentDone, setPaymentDone] = useState(false);

  const handlePayment = () => {
    setPaymentDone(true);
  };

  const handleIncrement = (index) => {
    const newCart = [...cartItems];
    newCart[index].quantity += 1;
    setCartItems(newCart);
  };

  const handleDecrement = (index) => {
    const newCart = [...cartItems];
    if (newCart[index].quantity > 1) {
      newCart[index].quantity -= 1;
      setCartItems(newCart);
    }
  };

  if (paymentDone) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 20px",
          backgroundImage: `url(${mainbg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
        }}
      >
        <div style={{ fontSize: "60px", color: "green" }}>✔</div>
        <h2 style={{ color: "green", marginTop: "20px" }}>
          Payment Done.
          <br />
          Order Successfully Placed!</h2>
        <p> Enjoy your meal 🎉</p>
      </div>
    );
  }

  const TAX_RATE = 0.18;
  const DELIVERY_CHARGE = 29.7;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax + (cartItems.length > 0 ? DELIVERY_CHARGE : 0);

  return (
    <section style={{ padding: "60px 40px" }}>
      <h2 style={{ fontSize: "32px", marginBottom: "20px", textAlign: "center" }}>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is empty.</p>
      ) : (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          {cartItems.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px",
                borderBottom: "1px solid #ddd",
              }}
            >
              <span>{item.name}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button
                  onClick={() => handleDecrement(i)}
                  style={{
                    padding: "5px 10px",
                    border: "1px solid #ccc",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => handleIncrement(i)}
                  style={{
                    padding: "5px 10px",
                    border: "1px solid #ccc",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
                <span>₹{(Number(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}

          {/* Summary section */}
          <div style={{ padding: "10px 0", borderTop: "1px solid #ddd", marginTop: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
              <span>Subtotal:</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
              <span>Tax (18%):</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
              <span>Delivery:</span>
              <span>₹{cartItems.length > 0 ? DELIVERY_CHARGE.toFixed(2) : "0.00"}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handlePayment}
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "15px",
              background: "#e63946",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
          Pay Now & Place Order
          </button>
        </div>
      )}
    </section>
  );
}
