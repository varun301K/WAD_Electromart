
import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Auth from "./Auth";
import CartPage from "./cartpage";
import CheckoutPage from "./CheckoutPage";
import OrderHistory from "./OrderHistory";

const products = [
  { id: 1, name: "Apple iPhone 15", category: "Mobiles", price: 59999, rating: 4.8, image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500" },
  { id: 2, name: "Samsung Galaxy S24", category: "Mobiles", price: 49999, rating: 4.7, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
  { id: 3, name: "HP Pavilion Laptop", category: "Laptops", price: 62999, rating: 4.6, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
  { id: 4, name: "Dell Inspiron Laptop", category: "Laptops", price: 55999, rating: 4.5, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500" },
  { id: 5, name: "Sony Wireless Headphones", category: "Audio", price: 4999, rating: 4.7, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 6, name: "JBL Bluetooth Speaker", category: "Audio", price: 2999, rating: 4.4, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
  { id: 7, name: "Smart Watch", category: "Accessories", price: 2499, rating: 4.3, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 8, name: "Wireless Keyboard", category: "Accessories", price: 1499, rating: 4.2, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
  { id: 9, name: "Samsung Smart TV", category: "Televisions", price: 42999, rating: 4.6, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500" },
  { id: 10, name: "LG LED Television", category: "Televisions", price: 35999, rating: 4.5, image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500" }
];

const categories = [
  { name: "Mobiles", icon: "📱" },
  { name: "Laptops", icon: "💻" },
  { name: "Audio", icon: "🎧" },
  { name: "Accessories", icon: "⌚" },
  { name: "Televisions", icon: "📺" },
  { name: "All", icon: "🛍️", label: "All Products" }
];

const formatPrice = (price) =>
  "$" + price.toLocaleString("en-IN");

function getSavedCart() {
  try {
    return JSON.parse(localStorage.getItem("electromartCart")) || [];
  } catch {
    return [];
  }
}

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("electromartCurrentUser"));
  } catch {
    return null;
  }
}

function App() {
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [showCheckoutPage, setShowCheckoutPage] = useState(false);
  const [cart, setCart] = useState(getSavedCart);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("recommended");

  const [cartOpen, setCartOpen] = useState(false);
  const [showCartPage, setShowCartPage] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [currentUser, setCurrentUser] = useState(getSavedUser);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    localStorage.setItem("electromartCart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setSelectedProduct(null);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sort]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product) {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    setCartOpen(true);
  }

  function changeQuantity(id, amount) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeProduct(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }

  function selectCategory(name) {
    setCategory(name);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  function handleLoginSuccess(user) {
    setCurrentUser({
      name: user.name,
      email: user.email
    });
    setShowAuth(false);
  }

  function handleLogout() {
    localStorage.removeItem("electromartCurrentUser");
    setCurrentUser(null);
    alert("You have been logged out.");
  }

  function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  if (!currentUser) {
    setCartOpen(false);
    setShowCartPage(false);
    setShowAuth(true);
    alert("Please login before checkout.");
    return;
  }

  setCartOpen(false);
  setShowCartPage(false);
  setShowCheckoutPage(true);
}

  // LOGIN AND SIGN UP PAGE
  if (showAuth) {
    return (
      <Auth
        onBack={() => setShowAuth(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }
if (showCheckoutPage) {
  return (
    <CheckoutPage
      cart={cart}
      user={currentUser}
      onBack={() => setShowCheckoutPage(false)}
      onPlaceOrder={() => {
        setCart([]);
        setShowCartPage(false);
      }}
    />
  );
}
if (showOrderHistory) {
  return (
    <OrderHistory
      user={currentUser}
      onBack={() => setShowOrderHistory(false)}
    />
  );
}
  // SEPARATE SHOPPING CART PAGE
  if (showCartPage) {
    return (
      <CartPage
        cart={cart}
        onBack={() => setShowCartPage(false)}
        onQuantityChange={changeQuantity}
        onRemove={removeProduct}
        onCheckout={checkout}
      />
    );
  }

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <h1>Electro<span>Mart</span></h1>

        <input
          type="text"
          placeholder="Search electronics..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="header-buttons">
          {currentUser ? (
            <>
              <button>
                👤 {currentUser.name}
              </button>
              {currentUser && (
  <button onClick={() => setShowOrderHistory(true)}>
    My Orders
  </button>
)}

              <button onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => setShowAuth(true)}>
              Login / Sign Up
            </button>
          )}

          <button onClick={() => setShowCartPage(true)}>
            🛒 Cart ({cartCount})
          </button>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#products">Products</a>
        <a href="#offers">Offers</a>
        <a href="#footer">Contact</a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div>
          <p className="tagline">WELCOME TO ELECTROMART</p>
          <h2>Upgrade Your<br />Digital Lifestyle</h2>
          <p>Discover the latest electronics at amazing prices.</p>
          <a href="#products" className="shop-btn">Shop Now</a>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section" id="categories">
        <h2>Shop By Category</h2>

        <div className="category-container">
          {categories.map((item) => (
            <button
              className="category"
              key={item.name}
              onClick={() => selectCategory(item.name)}
            >
              {item.icon}
              <h3>{item.label || item.name}</h3>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section" id="products">
        <h2>Featured Products</h2>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="recommended">Recommended</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

        <div className="product-container">
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <img
                  src={product.image}
                  alt={product.name}
                  onClick={() => setSelectedProduct(product)}
                />

                <h3 onClick={() => setSelectedProduct(product)}>
                  {product.name}
                </h3>

                <p>{formatPrice(product.price)}</p>
                <p>⭐ {product.rating}</p>

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* OFFERS */}
      <section className="offer-section" id="offers">
        <h2>Big Deals. Better Prices.</h2>
        <p>Explore exciting deals on your favourite electronics.</p>
        <a href="#products" className="shop-btn">Explore Deals</a>
      </section>

      {/* FOOTER */}
      <footer id="footer">
        <h2>ElectroMart</h2>
        <p>Your one-stop destination for electronics.</p>
        <p>© 2026 ElectroMart. All rights reserved.</p>
      </footer>

      {/* SLIDING CART */}
      {cartOpen && (
        <>
          <div
            className="cart-overlay active"
            onClick={() => setCartOpen(false)}
          />

          <aside className="side-cart active">
            <button
              className="close-cart"
              onClick={() => setCartOpen(false)}
            >
              ✕
            </button>

            <h2>Your Shopping Cart</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <h3>{item.name}</h3>
                  <p>{formatPrice(item.price)}</p>

                  <div className="quantity-controls">
                    <button onClick={() => changeQuantity(item.id, -1)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => changeQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeProduct(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}

            <h3 className="cart-total">
              Total: {formatPrice(cartTotal)}
            </h3>

            <button
              className="checkout-btn"
              onClick={() => {
                setCartOpen(false);
                setShowCartPage(true);
              }}
            >
              View Cart
            </button>
          </aside>
        </>
      )}

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div
          className="details-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="details-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-cart"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.category}</p>
            <p>⭐ {selectedProduct.rating}</p>
            <h3>{formatPrice(selectedProduct.price)}</h3>

            <button onClick={() => addToCart(selectedProduct)}>
              Add to Cart
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
