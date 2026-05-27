# Velour — Adult Products E-Commerce

A full-stack adult products e-commerce site built with React (Vite) + Node.js/Express.

## Project Structure

```
sextoy-shop/
├── backend/          # Node.js + Express REST API
│   ├── server.js     # Main server (products, cart, orders)
│   └── package.json
└── frontend/         # React + Vite SPA
    ├── src/
    │   ├── App.jsx               # Root + age gate + routing
    │   ├── main.jsx
    │   ├── context/
    │   │   └── CartContext.jsx   # Cart state + API calls
    │   ├── components/
    │   │   ├── AgeGate.jsx       # 18+ verification gate
    │   │   ├── Navbar.jsx
    │   │   └── ProductCard.jsx
    │   ├── pages/
    │   │   ├── Shop.jsx          # Product listing + filters
    │   │   ├── ProductDetail.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Checkout.jsx      # 3-step checkout
    │   │   └── OrderConfirmation.jsx
    │   └── styles/               # Per-component CSS
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Features

- ✅ Age verification gate (localStorage persisted)
- ✅ Product catalog with category filters, search, sort
- ✅ Product detail pages
- ✅ Shopping cart (session-based, backed by API)
- ✅ 3-step checkout (contact → shipping → payment)
- ✅ Order confirmation with order ID
- ✅ Discreet packaging messaging
- ✅ Responsive design
- ✅ Dark luxury theme (Cormorant Garamond + DM Sans)

## Quick Start

### 1. Start the backend
```bash
cd backend
npm install
npm run dev        # runs on http://localhost:4000
```

### 2. Start the frontend
```bash
cd frontend
npm install
npm run dev        # runs on http://localhost:5173
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/products | List products (filter: category, tag, search, sort) |
| GET | /api/products/:id | Get single product |
| GET | /api/cart/:sessionId | Get cart |
| POST | /api/cart/:sessionId/add | Add item to cart |
| PUT | /api/cart/:sessionId/update | Update item quantity |
| DELETE | /api/cart/:sessionId | Clear cart |
| POST | /api/orders | Place order |
| GET | /api/orders/:id | Get order by ID |

## Customization

- **Products**: Edit `backend/server.js` — replace the `products` array with your real catalog or add a database (MongoDB, PostgreSQL).
- **Payment**: Replace the demo checkout with a real payment gateway (Razorpay, Stripe, PayU).
- **Email**: Add Nodemailer or SendGrid to send order confirmation emails.
- **Images**: Replace placeholder URLs in product data with your actual product images.

## Production

- Add a real database (recommend MongoDB or PostgreSQL)
- Integrate a payment gateway (Razorpay is popular in India)
- Add authentication for order history
- Enable HTTPS
- Add a CDN for images

## Legal Notes

- Ensure compliance with local laws for adult content sales
- Add proper age verification documentation
- Include privacy policy and terms of service pages
- Enable SSL for all transactions
