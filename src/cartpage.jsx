
import "./cartpage.css";

function CartPage({ cart, onBack, onQuantityChange, onRemove, onCheckout }) {
  const formatPrice = (price) =>
    "$" + price.toLocaleString("en-IN");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <header className="cart-page-header">
        <h1>Electro<span>Mart</span></h1>
        <button onClick={onBack}>Continue Shopping</button>
      </header>

      <main className="cart-page-content">
        <h2>My Shopping Cart</h2>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty!</h3>
            <p>Discover our latest electronics.</p>
            <button onClick={onBack}>Start Shopping</button>
          </div>
        ) : (
          <div className="cart-page-layout">
            <div className="cart-products">
              {cart.map((item) => (
                <div className="cart-product" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.price)}</p>

                    <div className="cart-page-quantity">
                      <button
                        onClick={() => onQuantityChange(item.id, -1)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => onQuantityChange(item.id, 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="cart-page-remove"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <strong>
                    {formatPrice(item.price * item.quantity)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>

              <div>
                <span>Products</span>
                <span>{cart.length}</span>
              </div>

              <div>
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>

              <div>
                <span>Delivery</span>
                <span>Free</span>
              </div>

              <hr />

              <div className="cart-summary-total">
                <strong>Total</strong>
                <strong>{formatPrice(total)}</strong>
              </div>

              <button onClick={onCheckout}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default CartPage;
