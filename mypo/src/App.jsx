
import React, { useState } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Classic Red Roses", category: "Roses", price: 899, image: "https://images.unsplash.com/photo-1548094967-e25a127d1d4b?w=600" },
    { id: 2, name: "Pink Rose Elegance", category: "Roses", price: 1099, image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600" },
    { id: 3, name: "Sunshine Sunflowers", category: "Sunflowers", price: 799, image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600" },
    { id: 4, name: "White Lily Charm", category: "Lilies", price: 1299, image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600" },
    { id: 5, name: "Tulip Love", category: "Tulips", price: 999, image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600" },
    { id: 6, name: "Orchid Beauty", category: "Orchids", price: 1499, image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600" },
    { id: 7, name: "Pastel Mixed Blooms", category: "Mixed", price: 1199, image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600" },
    { id: 8, name: "Garden Celebration", category: "Mixed", price: 1599, image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=600" }
  ];

  const categories = ["All", "Roses", "Sunflowers", "Lilies", "Tulips", "Orchids", "Mixed"];

  const addToCart = (product) => {
    setCart((items) => {
      const found = items.find((item) => item.id === product.id);
      return found
        ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((items) => items
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCart((items) => items.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products.filter((product) => {
    const categoryMatch = category === "All" || product.category === category;
    const searchMatch = product.name.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

  return (
    <div className="website">
      <header className="navbar" id="home">
        <a href="#home" className="logo">BLOOM <span>& BLUSH</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#cart" className="cart-link">🛍 Cart ({cartCount})</a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">FLOWERS FOR EVERY MOMENT</p>
            <h1>Make Every Moment <span>Bloom Beautifully.</span></h1>
            <p className="hero-description">
              Thoughtfully arranged flowers to celebrate love,
              happiness and life's beautiful moments.
            </p>
            <a href="#shop" className="primary-btn">Explore Bouquets →</a>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=900"
              alt="Beautiful flower arrangement"
              onError={(event) => {
                event.currentTarget.src = "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900";
              }}
            />
          </div>
        </section>

        <section className="benefits">
          <span>✿ Fresh Flowers</span>
          <span>♡ Beautifully Wrapped</span>
          <span>✧ Made With Care</span>
          <span>♧ Special Moments</span>
        </section>

        <section className="shop-section" id="shop">
          <div className="shop-heading">
            <div>
              <p className="eyebrow">OUR FLOWER BOUTIQUE</p>
              <h2>Beautiful Bouquets</h2>
            </div>

            <input
              type="search"
              placeholder="Search bouquets..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.length ? filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600";
                    }}
                  />
                </div>

                <div className="product-details">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>

                  <div className="product-bottom">
                    <p className="product-price">{formatPrice(product.price)}</p>
                    <button onClick={() => addToCart(product)}>+ Add</button>
                  </div>
                </div>
              </article>
            )) : (
              <p className="no-products">No bouquets found. Try another search.</p>
            )}
          </div>
        </section>

        <section className="offer">
          <div>
            <p className="eyebrow">A LITTLE SOMETHING SPECIAL</p>
            <h2>Flowers make ordinary days extraordinary.</h2>
          </div>
          <a href="#shop" className="primary-btn">Shop Collection →</a>
        </section>

        <section className="cart-section" id="cart">
          <div className="cart-heading">
            <div>
              <p className="eyebrow">YOUR SELECTED FLOWERS</p>
              <h2>Your Shopping Bag <span>({cartCount})</span></h2>
            </div>
            <p className="cart-total">
              Total: <strong>{formatPrice(total)}</strong>
            </p>
          </div>

          <div className="cart-box">
            {cart.length === 0 ? (
              <p className="empty-cart">
                Your shopping bag is empty. Add a bouquet to get started.
              </p>
            ) : (
              cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.price)}</p>
                  </div>

                  <div className="quantity">
                    <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}

            <button
              className="checkout-btn"
              disabled={cart.length === 0}
              onClick={() => window.alert("Checkout demonstration! Online ordering is not connected yet.")}
            >
              Proceed to Checkout →
            </button>
          </div>
        </section>

        <section className="about-contact" id="about">
          <div className="about-copy">
            <p className="eyebrow">OUR STORY</p>
            <h2>More Than Flowers, A Feeling.</h2>
            <p>
              At Bloom & Blush, we believe every flower has a story.
              From thoughtful everyday surprises to unforgettable
              celebrations, we bring people closer through beautiful
              floral arrangements. Every bouquet is selected and
              arranged with care.
            </p>
          </div>

          <div className="contact-copy" id="contact">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Stay in Bloom</h2>
            <p>Email: hello@bloomandblush.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Chennai, Tamil Nadu</p>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="footer-logo">BLOOM & BLUSH</a>
        <p>Making beautiful moments bloom.</p>
        <p className="copyright">© 2026 Bloom & Blush. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;

