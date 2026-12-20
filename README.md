# PixelMart – Digital Product Marketplace (Client)

PixelMart is a multi-vendor marketplace for digital products. Creators (sellers) sell UI kits, fonts, e-books, templates, presentations, icons, photos and audio; buyers pay securely and download their files privately; admins moderate users, products, orders, payments and reviews.

- **Live site:** https://pixelmart-client-silk.vercel.app
- **Live API (Express server):** https://pixelmart-server-kohl.vercel.app
- **Server repository:** https://github.com/TunazzinaEmma2002/pixelmart-server
- **Client repository:** https://github.com/TunazzinaEmma2002/pixelmart-client

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@pixelmart.com | Demo@123 |
| Seller | seller@pixelmart.com | Demo@123 |
| Buyer | buyer@pixelmart.com | Demo@123 |

**Test payment (Stripe test mode):** use card `4242 4242 4242 4242`, any future expiry date (for example `12/30`), any 3 digit CVC and any name or email. No real money is charged.

## Features
- **Three roles:** Admin, Seller, Buyer. Every new user (email or Google) starts as a Buyer. A buyer can apply to become a seller and an admin approves it.
- **Authentication:** Better Auth with the MongoDB adapter, email + password (at least one uppercase, one lowercase letter and 6 characters) and optional Google login. A logged-in user stays logged in when a private page is reloaded.
- **Public pages:** Home (animated hero, search, featured products, trending, featured creators, AI recommendations, reviews, why choose us), Explore (server-side search, category/price/rating/file-type filters, sort, pagination), Product details, Become a Seller, About, Contact, Login, Register, Privacy Policy, Terms & Conditions.
- **Protected pages:** Profile, Checkout, Payment success / failed / cancelled, Unauthorized, custom 404, loading and error pages.
- **Buyer dashboard:** overview with charts, purchases with secure download, my reviews, profile.
- **Seller dashboard:** overview with charts, add / edit products (private file upload), sales, earnings (10% platform commission, seller keeps 90%), reviews, profile.
- **Admin dashboard:** overview charts, users (change role, block / unblock), seller applications, product moderation (approve / reject / archive), orders, payments, reviews, categories.
- **AI product recommendation:** the buyer describes a project and Google Gemini picks matching products. The request goes through the Express server, the API key never reaches the browser.
- **Payments:** Stripe Checkout (test mode). The price is calculated on the server and the payment is verified with Stripe before a file is unlocked.
- **Optional features:** Wishlist and Product comparison.
- **Design:** dark violet theme, intro loader, animated hero, page transitions, click effects, responsive layout.

## Tech stack
Next.js (App Router), React, Tailwind CSS, Better Auth + MongoDB, Express.js (separate server repository), MongoDB Atlas, Stripe, Google Gemini.

## npm packages
`next`, `react`, `react-dom`, `better-auth`, `mongodb`, `motion` (Framer Motion), `recharts`, `react-hot-toast`, `sweetalert2`, `lucide-react`, `tailwindcss`, `@tailwindcss/postcss`, `dotenv`

## How login works
Better Auth runs inside this Next.js app (`lib/auth.js`) with the MongoDB adapter and the JWT plugin. After login the browser asks for a short token (`authClient.token()`) and sends it as `Authorization: Bearer` to the Express server. The server verifies the token with our public keys (`/api/auth/jwks`) and reads the role from the database, so a role is never trusted from the browser. `proxy.js` only checks that a session cookie exists; the real role checks happen in the dashboards and on the server.

## Environment variables
Copy `.env.example` to `.env.local` and fill in your own values. Secrets are never committed.

| Name | Meaning |
|---|---|
| `MONGODB_URI`, `MONGODB_DB` | MongoDB Atlas connection string and database name (same database as the server) |
| `BETTER_AUTH_SECRET` | long random text |
| `BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL` | public URL of this client |
| `NEXT_PUBLIC_API_URL` | public URL of the Express server |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | optional Google login |
| `NEXT_PUBLIC_IMGBB_KEY` | optional, for image uploads |

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000
npm run seed:users   # creates the admin / seller / buyer demo accounts
```
Then run `npm run seed` in the server project to add demo products, orders and reviews.
