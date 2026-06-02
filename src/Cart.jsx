import React from "react";
import "./App.css";

function Cart({ cart,setCart }) {

  const subtotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  return (
    <div className="cart-page">

      <h1 style={{ textAlign: "center" }}>Your Cart</h1>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>No items in cart</p>
      ) : (
        <div className="cart-items">

          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <span>{item.title}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

          <hr />

          <div className="cart-bill">
            <p>Subtotal: ₹{subtotal}</p>
            <p>Tax (5%): ₹{tax.toFixed(2)}</p>
            <h3>Total: ₹{total.toFixed(2)}</h3>
          </div>
          <button onClick={() => setCart([])}>Clear Cart</button>
        </div>
      )}

    </div>
  );
}

export default Cart;