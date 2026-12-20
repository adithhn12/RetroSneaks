# 👟 RetroSneaks

A full-stack demonstration sneaker e-commerce web application built with HTML, CSS, JavaScript, and Node.js/Express—featuring product browsing, search and price filtering, wishlist saving, a slide-out cart drawer, secure session authentication, promo codes, simulated checkout, and an admin dashboard.

> **Note:** RetroSneaks is an educational/portfolio demo project and **not a real retail store**. No physical sneakers are stocked, sold, or shipped, and all checkout/payment steps (including the dummy QR code) are simulated.

## 📸 Preview

![RetroSneaks](RetroSneaks.png)

## ✨ Features

### 👟 Sneaker Collections & Filtering

Browse 28 sneakers across 5 collections with search, price-range filtering (`Under ₹1,500`, `₹1,500 – ₹3,000`, `Above ₹3,000`), price sorting, and a wishlist-only filter:

- Travis Scott
- Nike Dunks
- Air Jordans
- Air Force 1
- Adidas

### 🛍️ Product Pages & Size Guide

Each sneaker has a dedicated product page (`products.html`) showing live per-size stock counts (`UK 6`–`UK 9`), out-of-stock indicators, and an interactive UK/US/EU/cm **Size Guide** modal.

### 🛒 Slide-Out Cart Drawer & Checkout

- Slide-out cart drawer (`cart-drawer.js`) accessible from the navbar on browsing pages
- Full cart page (`cart.html`) with quantity updates, item removal, editable delivery address, and promo code validation (`RETRO10`, `SNEAK200`)
- Payment method selection: Simulated UPI (non-scannable Demo QR + `demo-retrosneaks@upi`), Card, or Cash on Delivery (COD)
- Printable order receipt with generated Order ID (`RS-1001`, etc.)

### 👤 User Authentication & Order History

- Password hashing with Node's `crypto.scryptSync` and HMAC-SHA256 signed `HttpOnly` session cookies (with `localStorage` fallback if opened statically)
- Account modal displaying profile details and past order history with live order statuses

### 🛠️ Admin Dashboard

Protected `admin.html` dashboard for admins to add/delete products and update customer order statuses (`Confirmed` → `Processing` → `Shipped` → `Delivered`).

## 🛠️ Technologies

- **Frontend:** HTML5, CSS3 (`styles.css`), Vanilla JavaScript (`auth.js`, `products.js`, `cart-drawer.js`)
- **Backend:** Node.js, Express (`server.js`), JSON persistence (`db.json`)

## 📁 Project Structure

```text
RetroSneaks/
├── Adidas/
├── Air Force/
├── Dunks/
├── Jordans/
├── Travis Scott/
│
├── index.html
├── products.html
├── cart.html
├── payment.html
├── info.html
├── admin.html
│
├── server.js
├── auth.js
├── products.js
├── cart-drawer.js
├── styles.css
├── package.json
│
├── RetroSneaks.png
├── payment-methods.jpg
└── img*.jpg
```

## 🚀 Getting Started

1. Clone the repository:

```bash
git clone https://github.com/adithhn12/RetroSneaks.git
cd RetroSneaks
```

2. Install dependencies and start the server:

```bash
npm install
npm start
```

3. Open in your browser:

```text
http://localhost:3000
```

### Demo Credentials & Promo Codes

- **Admin Account:** `admin@retrosneaks.in` / `admin123`
- **Promo Codes:** `RETRO10` (10% off orders ₹1,000+) • `SNEAK200` (₹200 off orders ₹1,500+)

## 🔄 Application Flow

```text
Home (index.html)
  ↓
Browse / Search / Filter / Wishlist
  ↓
Product Details & Size Guide (products.html)
  ↓
Slide-Out Cart Drawer / Cart Page (cart.html)
  ↓
Login / Register (auth.js)
  ↓
Apply Promo Code & Checkout
  ↓
Simulated Payment & Receipt (payment.html)
  ↓
Order History & Admin Status Updates (admin.html)
```
