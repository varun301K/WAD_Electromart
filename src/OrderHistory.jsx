
import { useState } from "react";
import "./OrderHistory.css";

function OrderHistory({ user, onBack }) {
  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("electromartOrders") || "[]")
      .filter((order) => order.email === user.email)
  );

  const formatPrice = (price) =>
    "$" + price.toLocaleString("en-IN");

  function cancelOrder(orderId) {
    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }

    const allOrders = JSON.parse(
      localStorage.getItem("electromartOrders") || "[]"
    );

    const updatedOrders = allOrders.map((order) =>
      order.id === orderId
        ? { ...order, status: "Cancelled" }
        : order
    );

    localStorage.setItem(
      "electromartOrders",
      JSON.stringify(updatedOrders)
    );

    setOrders(updatedOrders.filter(
      (order) => order.email === user.email
    ));
  }

  return (
    <div className="history-page">
      <header className="history-header">
        <h1>Electro<span>Mart</span></h1>
        <button onClick={onBack}>← Back to Shopping</button>
      </header>

      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h3>No orders yet!</h3>
          <p>Your orders will appear here after checkout.</p>
        </div>
      ) : (
        orders.slice().reverse().map((order) => (
          <div className="history-card" key={order.id}>
            <h3>Order ID: {order.id}</h3>
            <p>Date: {order.date}</p>
            <p>Payment: {order.payment}</p>
            <p>Delivery Address: {order.address}, {order.city}</p>

            <div className="history-items">
              {order.items.map((item) => (
                <p key={item.id}>
                  {item.name} × {item.quantity}
                </p>
              ))}
            </div>

            <h3>Total: {formatPrice(order.total)}</h3>

            <p>
              Status: <strong>{order.status || "Placed"}</strong>
            </p>

            {order.status !== "Cancelled" && (
              <button
                className="cancel-order-btn"
                onClick={() => cancelOrder(order.id)}
              >
                Cancel Order
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;
