# Caffeine Cove — Smart Café Management System

Full-stack MERN rebuild of the Caffeine Cove site: landing page, auth, menu with
cart/checkout, testimonials, reservations, and an admin dashboard (orders/bill +
reservations) — replacing the original PHP `bill.php` backend.

## Stack
- **Frontend:** React 18 + Vite + React Router + Tailwind CSS + Axios
- **Backend:** Node.js + Express + JWT auth + bcrypt
- **Database:** MongoDB + Mongoose

## Project structure
```
cafeine-cove/
  backend/     Express API (auth, menu, orders, reservations, testimonials)
  frontend/    React SPA
```

## 1. Backend setup
```bash
cd backend
cp .env.example .env      # then edit MONGO_URI / JWT_SECRET as needed
npm install
npm run seed               # loads menu items, testimonials, and an admin user
npm run dev                 # starts API on http://localhost:5000
```
Seeded admin login: `admin@caffeinecove.com` / `admin123`

Requires a running MongoDB instance (local `mongod` or a MongoDB Atlas
connection string in `MONGO_URI`).

## 2. Frontend setup
```bash
cd frontend
npm install
npm run dev                 # starts Vite dev server on http://localhost:5173
```
The Vite dev server proxies `/api` requests to `http://localhost:5000`, so run
both servers together.

## 3. Build for production
```bash
cd frontend
npm run build                # outputs static files to frontend/dist
```
Serve `frontend/dist` with any static host (Nginx, Vercel, Netlify) and point
it at your deployed backend URL (update `baseURL` in `src/api.js` or use an
env var + reverse proxy).

## API overview
| Method | Route                      | Description                          | Auth       |
|--------|-----------------------------|---------------------------------------|------------|
| POST   | /api/auth/signup            | Register a new customer              | Public     |
| POST   | /api/auth/login             | Log in, returns JWT                  | Public     |
| GET    | /api/menu                   | List menu items                      | Public     |
| POST   | /api/menu                   | Add menu item                        | Admin      |
| POST   | /api/orders                 | Place an order (cart checkout)       | Customer   |
| GET    | /api/orders/mine            | Your own order history               | Customer   |
| GET    | /api/orders                 | All orders + grand total (bill view) | Admin      |
| PUT    | /api/orders/:id/status      | Update order status                  | Admin      |
| POST   | /api/reservations           | Book a table                         | Public     |
| GET    | /api/reservations           | List all reservations                | Admin      |
| GET    | /api/testimonials           | List approved testimonials           | Public     |
| POST   | /api/testimonials           | Submit a testimonial                 | Customer   |

## Notes
- Passwords are hashed with bcrypt; sessions use JWT bearer tokens stored in
  `localStorage` on the client.
- The Admin dashboard (`/admin`) reproduces the original `bill.php` order
  listing with a running grand total, plus a reservations table.
- Swap the map placeholder on the Contact page for Google Maps / Leaflet by
  adding an API key and embedding it in `src/pages/Contact.jsx`.
