# Product Management System - Unit 17 (React)

React single page application built for the Grade 3 Semester 1 field training guide, Unit 17: a product catalog with cart and routing, plus the authentication layer the unit's TC 5.5 calls for.

## Stack

- Vite + React 18
- Bootstrap 5 (imported globally in `src/main.jsx`)
- axios for the live product feed
- react-router-dom for client-side routing

## Setup

```bash
npm install
npm run dev
```

Opens on http://localhost:5173. The catalog reads live products from the FakeStore API, so the browser needs internet access.

## Accounts

| Username | Password | Lands on |
| --- | --- | --- |
| `admin` | `admin123` | `/add-product` - the admin-only product form |
| `owner` | `owner123` | `/cart` |
| `student` | `student123` | `/` - the catalog |

The session is kept in `localStorage`, so a refresh keeps you signed in, and Logout in the navbar clears it.

## Routes

| Path | Access | Content |
| --- | --- | --- |
| `/login` | public | Sign-in form with the demo accounts |
| `/` | signed in | Catalog: search, category filters, add to cart |
| `/add-product` | admin | Add-product form, then redirect back to the catalog |
| `/cart` | signed in | Cart items, total, remove and clear |

## Files

| File | Purpose |
| --- | --- |
| `src/main.jsx` | Renders the app and imports the Bootstrap CSS and JS bundle |
| `src/App.jsx` | Navigation bar, cart page, live product fetch, routes |
| `src/components/ProductCard.jsx` | Reusable card with the computed discount badge |
| `src/components/ProductList.jsx` | Static sample list rendered with `.map()` |
| `src/components/AddProductForm.jsx` | Controlled object state, `useNavigate` on submit |
| `src/components/QuantityTracker.jsx` | Quantity control clamped at 1 |
| `src/components/ThemeToggle.jsx` | Light and dark switch driven by props |
| `src/components/ProtectedRoute.jsx` | Redirects visitors to `/login` and blocks the wrong role |
| `src/context/CartContext.jsx` | `createContext` + `useReducer` cart with the `useCart` hook |
| `src/context/AuthContext.jsx` | Three demo accounts, `localStorage` session, `useAuth` hook |
| `src/pages/Catalog.jsx` | Search, category filter and add-to-cart over the lifted products |
| `src/pages/Login.jsx` | Sign-in form |
