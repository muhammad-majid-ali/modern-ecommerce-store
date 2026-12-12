import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cart.length) return;

    setSuccess(true);
    clearCart();
  };

  if (success) {
    return (
      <section className="empty-state">
        <h1>🎉 Order Placed Successfully!</h1>
        <p>Thank you, {form.name}. Your demo order has been received.</p>
        <Link to="/" className="primary-btn">
          Back to Home
        </Link>
      </section>
    );
  }

  if (!cart.length) {
    return (
      <section className="empty-state">
        <h2>Your cart is empty</h2>
        <Link to="/" className="primary-btn">
          Start Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout-container">
      <div className="checkout-form">
        <h1>Checkout</h1>
        <p>Enter your delivery information.</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Your phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter your complete address"
            required
          />

          <button className="primary-btn full-btn" type="submit">
            Place Demo Order
          </button>
        </form>
      </div>

      <aside className="summary">
        <h2>Order Summary</h2>
        <div className="summary-row">
          <span>Items</span>
          <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </aside>
    </section>
  );
}