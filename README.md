# Ex02 flexbox
## Date: 9.12.26

## AIM
To create a commercial website using CSS Flexbox.

## ALGORITHM
### STEP 1
Create an HTML file (index.html)

### STEP 2
Create a CSS file (style.css)

### STEP 3
Include a navigation bar with links to different sections.

### STEP 4
Add structured sections for Homepage, Products / Services, About Us, Contact Details and User Account.

### STEP 5
Include social media links at the footer with copyright information.

### STEP 6
Define global styles for fonts, colors, and layout.

### STEP 7
Style the header, navigation bar, and sections.

### STEP 8
Use Flexbox for layout design.

### STEP 9
Add hover effects and transitions for interactivity.

### STEP 10
Add Images and Media.

### STEP 11
Use optimized images for a professional look.

### STEP 12
Open the HTML file in a browser to check layout and functionality.

### STEP 13
Fix styling issues and refine content placement.

### STEP 14
Deploy the website.

### STEP 15
Upload to GitHub Pages for free hosting.

## PROGRAM
##App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 75px;
}

body {
  font-family: Arial, sans-serif;
  background: #fff;
  color: #38313d;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

.website {
  width: 100%;
  overflow: hidden;
}

.navbar {
  min-height: 68px;
  padding: 10px 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  background: #f1eafa;
}

.logo,
.footer-logo {
  color: #62417f;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: 1.5px;
  white-space: nowrap;
}

.logo span {
  color: #a17bc0;
}

.navbar nav {
  display: flex;
  gap: 22px;
}

.navbar nav a {
  color: #51445d;
  font-size: 13px;
}

.navbar nav a:hover {
  color: #9566b8;
}

.cart-link,
.primary-btn {
  display: inline-block;
  color: #fff;
  background: #80609d;
  border-radius: 5px;
  padding: 10px 17px;
  font-size: 13px;
  white-space: nowrap;
}

.cart-link:hover,
.primary-btn:hover,
.checkout-btn:hover:not(:disabled) {
  background: #5d3e78;
}

.hero {
  min-height: 300px;
  padding: 30px 8%;
  display: grid;
  grid-template-columns: 1fr 0.9fr;
  align-items: center;
  gap: 35px;
  background: #faf8fc;
}

.eyebrow {
  color: #9871b5;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-bottom: 9px;
}

.hero h1 {
  max-width: 520px;
  color: #403249;
  font: 700 clamp(28px, 3.2vw, 42px)/1.13 Georgia, serif;
}

.hero h1 span {
  color: #9572b0;
}

.hero-description {
  max-width: 390px;
  margin: 12px 0 17px;
  color: #77717d;
  font-size: 13px;
  line-height: 1.6;
}

.hero-image img {
  display: block;
  width: 100%;
  height: 235px;
  object-fit: cover;
  border-radius: 7px;
}

.benefits {
  min-height: 43px;
  padding: 10px 5%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 20px;
  background: #eee5f5;
  color: #644d78;
  font-size: 12px;
  font-weight: 700;
}

.shop-section {
  padding: 28px 6% 34px;
  background: #fff;
}

.shop-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 13px;
}

.shop-heading h2,
.cart-heading h2,
.about-contact h2 {
  color: #493a55;
  font: 700 27px/1.15 Georgia, serif;
}

.shop-heading input {
  width: 230px;
  padding: 10px 13px;
  border: 1px solid #d9c9e5;
  border-radius: 5px;
  outline: none;
  font-size: 12px;
}

.shop-heading input:focus {
  border-color: #9871b5;
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 17px;
}

.category-list button {
  padding: 7px 14px;
  border: 1px solid #d8c6e7;
  border-radius: 20px;
  background: #fff;
  color: #6e5782;
  font-size: 11px;
}

.category-list button.active,
.category-list button:hover {
  color: #fff;
  background: #80609d;
  border-color: #80609d;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 13px;
}

.product-card {
  overflow: hidden;
  border-radius: 7px;
  background: #fff;
  box-shadow: 0 2px 12px rgba(80, 54, 100, 0.1);
}

.product-image img {
  display: block;
  width: 100%;
  height: 135px;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover .product-image img {
  transform: scale(1.04);
}

.product-details {
  padding: 10px 11px 11px;
}

.product-category {
  margin-bottom: 5px;
  color: #a080b8;
  font-size: 9px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.product-details h3 {
  min-height: 30px;
  margin-bottom: 7px;
  color: #483b50;
  font-size: 13px;
}

.product-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
}

.product-price {
  color: #775398;
  font-size: 14px;
  font-weight: 700;
}

.product-bottom button {
  padding: 7px 12px;
  border: 0;
  border-radius: 4px;
  background: #eee5f5;
  color: #684a82;
  font-size: 11px;
  font-weight: 700;
}

.product-bottom button:hover {
  background: #80609d;
  color: #fff;
}

.no-products {
  padding: 20px;
  color: #776c80;
  font-size: 13px;
}

.offer {
  padding: 17px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  background: linear-gradient(110deg, #e9dcf3, #f6f0fa);
}

.offer .eyebrow {
  margin-bottom: 5px;
}

.offer h2 {
  color: #594269;
  font: 700 21px Georgia, serif;
}

.cart-section {
  padding: 27px 7%;
  background: #fff;
}

.cart-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.cart-heading h2 span {
  color: #9871b5;
  font: 14px Arial, sans-serif;
}

.cart-total {
  color: #493a55;
  font-size: 13px;
}

.cart-total strong {
  color: #80609d;
  font-size: 17px;
}

.cart-box {
  max-width: 950px;
  margin: auto;
  padding: 12px 17px;
  border: 1px solid #e6dced;
  border-radius: 7px;
  background: #faf8fc;
}

.empty-cart {
  padding: 10px;
  color: #807587;
  text-align: center;
  font-size: 12px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 8px 0;
  border-bottom: 1px solid #e6dced;
}

.cart-item img {
  width: 48px;
  height: 48px;
  border-radius: 5px;
  object-fit: cover;
}

.cart-info {
  flex: 1;
}

.cart-info h3 {
  margin-bottom: 4px;
  color: #493a55;
  font-size: 12px;
}

.cart-info p {
  color: #80609d;
  font-size: 12px;
  font-weight: 700;
}

.quantity {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 12px;
}

.quantity button {
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 4px;
  background: #e9ddf2;
  color: #62417f;
}

.remove-btn {
  border: 0;
  background: transparent;
  color: #a34f68;
  font-size: 11px;
}

.checkout-btn {
  display: block;
  margin: 10px 0 0 auto;
  padding: 9px 16px;
  border: 0;
  border-radius: 4px;
  background: #80609d;
  color: #fff;
  font-size: 11px;
}

.checkout-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.about-contact {
  padding: 24px 8%;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 35px;
  background: #f1eafa;
}

.about-contact h2 {
  margin-bottom: 8px;
  font-size: 23px;
}

.about-contact p:not(.eyebrow) {
  color: #71657a;
  font-size: 12px;
  line-height: 1.6;
}

.contact-copy p:not(.eyebrow) {
  margin-bottom: 3px;
}

footer {
  padding: 14px 7% 10px;
  background: #483650;
  color: #ddd2e4;
  text-align: center;
  font-size: 11px;
}

.footer-logo {
  display: inline-block;
  margin-bottom: 5px;
  color: #e3d2f0;
  font-size: 16px;
}

.copyright {
  margin-top: 9px;
  padding-top: 8px;
  border-top: 1px solid #76647e;
  font-size: 10px;
}

@media (max-width: 800px) {
  .navbar {
    flex-wrap: wrap;
  }

  .navbar nav {
    order: 3;
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
    gap: 14px;
  }

  .hero {
    min-height: 0;
    padding: 25px 6%;
    gap: 20px;
  }

  .hero-image img {
    height: 190px;
  }

  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .navbar {
    padding: 12px 5%;
  }

  .logo {
    font-size: 18px;
  }

  .hero {
    grid-template-columns: 1fr;
  }

  .hero-image img {
    height: 180px;
  }

  .shop-heading,
  .cart-heading,
  .offer {
    align-items: flex-start;
    flex-direction: column;
  }

  .shop-heading input {
    width: 100%;
  }

  .product-grid {
    gap: 10px;
  }

  .product-image img {
    height: 125px;
  }

  .product-details h3 {
    font-size: 12px;
  }

  .about-contact {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .cart-item {
    flex-wrap: wrap;
  }

  .cart-info {
    min-width: 120px;
  }
}
```
App.jsx
```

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
```

## OUTPUT
![alt text](mypo/1.1.png)
![alt text](mypo/1.2.png)




## RESULT
The program for creating commercial website using CSS Flexbox is executed successfully.# flexbox