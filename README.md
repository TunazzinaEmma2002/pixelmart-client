# PixelMart – Digital Product Marketplace (Client)

Buy and sell UI kits, fonts, e-books, templates and more. Buyers pay with Stripe and download files privately; sellers earn 90% of every sale; admins moderate everything.

- **Live site:** https://pixelmart-client-silk.vercel.app
- **Live API (server):** https://pixelmart-server-kohl.vercel.app
- **Server repo:** https://github.com/TunazzinaEmma2002/pixelmart-server

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@pixelmart.com | Demo@123 |
| Seller | seller@pixelmart.com | Demo@123 |
| Buyer | buyer@pixelmart.com | Demo@123 |

**Test payment (Stripe test mode):** card `4242 4242 4242 4242`, any future expiry date, any CVC. No real money is charged.

## Features
- Roles: **Admin / Seller / Buyer** (everyone starts as Buyer, Google login too). Password rule: upper + lower case, min 6 characters.
- Public pages: Home (hero search, featured, trending, creators, AI recommendations, reviews, why choose us), Explore (server-side search, filters, sort, pagination), Product details (order summary, verified reviews), Become a Seller, About, Contact, Login, Register, Privacy, Terms.
- Protected pages: Profile, Checkout, Payment success / failed / cancelled, Unauthorized, 404.
- Buyer dashboard: overview charts, purchases + secure download, reviews, profile.
- Seller dashboard: overview charts, add/edit products (private file upload), sales, earnings (10% / 90%), reviews.
- Admin dashboard: charts, users (role, block), seller applications, product moderation, orders, payments, reviews, categories.
- Optional features: **Wishlist** and **Product comparison**.
- Loading page, error page, no redirect to login when a logged-in user reloads a private page.

## npm packages
next, react, better-auth, mongodb, motion (Framer Motion), recharts, react-hot-toast, sweetalert2, lucide-react, tailwindcss, @tailwindcss/postcss, dotenv

## How login works
Better Auth runs inside this Next.js app (`lib/auth.js`) with the MongoDB adapter and the JWT plugin. After login the browser asks for a short token (`authClient.token()`) and sends it as `Authorization: Bearer` to the Express server, which verifies it with our public keys (`/api/auth/jwks`) and reads the role from the database. `proxy.js` only checks that a session cookie exists; real role checks happen in the dashboards and on the server.

## Environment variables
Copy `.env.example` to `.env.local` and fill it in (see the file for each name).

## Run
```bash
npm install
npm run dev          # http://localhost:3000
npm run seed:users   # creates admin / seller / buyer demo accounts
```
Then run the server project's `npm run seed` for products, orders and reviews.
