
import { useState } from "react";
import "./CheckoutPage.css";

const formatPrice = (price) =>
  "$" + price.toLocaleString("en-IN");

function CheckoutPage({ cart, user, onBack, onPlaceOrder }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const order = {
      id: "EM" + Date.now(),
      customer: user.name,
      email: user.email,
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city"),
      pincode: formData.get("pincode"),
      payment: formData.get("payment"),
      items: cart,
      total,
      date: new Date().toLocaleString()
    };

    const savedOrders = JSON.parse(
      localStorage.getItem("electromartOrders") || "[]"
    );

    localStorage.setItem(
      "electromartOrders",
      JSON.stringify([...savedOrders, order])
    );

    setOrderId(order.id);
    onPlaceOrder();
    setOrderPlaced(true);
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for shopping with ElectroMart.</p>
          <h3>Order ID: {orderId}</h3>
          <p>Your order has been recorded successfully.</p>
          <button onClick={onBack}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <header className="checkout-header">
        <h1>Electro<span>Mart</span></h1>
        <button onClick={onBack}>← Back</button>
      </header>

      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h3>Delivery Information</h3>

          <label>Full Name</label>
          <input value={user.name} readOnly />

          <label>Email Address</label>
          <input value={user.email} readOnly />

          <label>Phone Number</label>
          <input
            name="phone"
            type="tel"
            placeholder="Enter phone number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            placeholder="House number, street, area"
            required
          />

          <div className="checkout-fields">
            <div>
              <label>City</label>
              <input name="city" placeholder="Enter city" required />
            </div>

            <div>
              <label>PIN Code</label>
              <input
                name="pincode"
                placeholder="6-digit PIN"
                pattern="[0-9]{6}"
                maxLength="6"
                required
              />
            </div>
          </div>

          <h3>Payment Method</h3>

          <label className="payment-option">
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              defaultChecked
            />
            Cash on Delivery
          </label>

          <button className="place-order-btn" type="submit">
            Place Order
          </button>
        </form>

        <div className="order-summary">
          <h3>Order Summary</h3>

          {cart.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>
                {formatPrice(item.price * item.quantity)}
              </strong>
            </div>
          ))}

          <hr />

          <div className="summary-total">
            <span>Total Amount</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <p className="demo-note">
            Demo checkout. No real payment will be collected.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
