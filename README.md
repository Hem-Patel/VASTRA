# VASTRA — Apparel, Footwear & Archive

**VASTRA** is a modern, full-stack e-commerce web application built with the MERN stack, featuring a custom editorial & technical spec-sheet UI, JWT + Redis authentication, Stripe INR online checkout, Cash on Delivery (COD), automated HTML order confirmation emails, and a full Admin Control Console.

---

## Key Features

### Storefront & Customer Experience
* **Curated Catalog & Live Search:** Browse 7 departments (*Shoes, T-Shirts, Jeans, Jackets, Suits, Glasses, Bags*), inspect product detail pages with size selectors, and search items instantly from the header.
* **Smart Shopping Bag & Tiered Coupons:** Add/update quantities in real time, apply percentage promo codes (`WELCOME10`, `STREET20`, `VIP30`, `FLASH40`), or unlock a **free gift product** automatically on orders above ₹10,000 (`FREEGIFT10K`).
* **Flexible Checkout (Stripe INR + COD):** Pay securely via **Stripe Checkout (INR)** or place **Cash on Delivery (COD)** orders using saved profile delivery addresses.
* **Order History & Live Delivery Tracker:** Track every order across a 4-stage dispatch pipeline (*Confirmed → Shipped → Out for Delivery → Delivered*).
* **Automated Email Receipts:** Sends itemized HTML order confirmation emails via Nodemailer upon purchase.

### Admin Control Console (`/secret-dashboard`)
* **Inventory & Product Management:** Create new products with Cloudinary image hosting, toggle Featured Releases, restock inventory (`+5` quick action), or remove listings.
* **Order Fulfillment Manager:** Inspect customer shipping addresses, payment methods, and ordered items, and update delivery statuses live.
* **7-Day Sales & Revenue Analytics:** Interactive Recharts dashboard tracking total users, products, sales volume, and revenue in `₹`.

---

## Tech Stack

* **Frontend:** React 19, Vite, Tailwind CSS, Zustand, Framer Motion, React Router, Recharts, Lucide Icons
* **Backend:** Node.js, Express, MongoDB & Mongoose, Upstash Redis (JWT Refresh Tokens & Featured Product Caching)
* **Integrations:** Stripe Payments (INR), Cloudinary (Media Storage), Nodemailer (Order Emails)

---

## Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com
cd VASTRA
```

### 2. Install Dependencies
```bash
npm install
npm install --prefix frontend
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
UPSTASH_REDIS_URL=your_upstash_redis_url
ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
CLIENT_URL=http://localhost:5173
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
NODE_ENV=development
```

Create a `frontend/.env` file:
```env
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

### 4. Run Locally
```bash
# Terminal 1 — Start Backend API (http://localhost:5000)
npm run dev

# Terminal 2 — Start Frontend Dev Server (http://localhost:5173)
cd frontend && npm run dev
```
