# Lumière Beauty

A premium beauty and cosmetics **affiliate marketing** website. Visitors browse curated makeup, skincare, and beauty essentials, then use **Shop Now** buttons to purchase on external retailer websites.

This is not a traditional e-commerce store. There is no cart, checkout, payment gateway, or inventory system.

## Stack

- **Frontend:** Angular 21, TypeScript, standalone components, Angular Router
- **Backend:** Node.js, Express REST API
- **Database:** MongoDB (local for development, MongoDB Atlas for production)
- **Auth:** JWT + hashed admin passwords
- **Deployment:** Vercel (Angular frontend + serverless API) and MongoDB Atlas free tier

## Project structure

```
/frontend    Angular application
/backend     Express API, models, seed data
/api         Vercel serverless entry for the Express app
vercel.json  Frontend + API routing
```

## Local setup

### 1. Start MongoDB

Use a local MongoDB server or a free MongoDB Atlas cluster.

### 2. Configure the API

```bash
cd backend
copy .env.example .env
```

Update `backend/.env` with your MongoDB URI, JWT secret, and admin credentials.

### 3. Install and run

```bash
npm run install:all
npm run seed
npm run dev:api
```

In a second terminal:

```bash
npm run dev:web
```

Open [http://localhost:4200](http://localhost:4200).

The Angular dev server proxies `/api` to `http://localhost:3000`.

### Default local admin

- Email: `admin@lumierebeauty.com`
- Password: `LumiereAdmin123!`

Change these values in `backend/.env` before any public deployment.

## API

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | `/api/products` | Public |
| GET | `/api/products/:id` | Public |
| GET | `/api/products/category/:category` | Public |
| POST | `/api/products` | Admin |
| PUT | `/api/products/:id` | Admin |
| DELETE | `/api/products/:id` | Admin |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Admin |
| GET | `/api/categories` | Public |
| POST | `/api/contact` | Public |
| POST | `/api/newsletter` | Public |

Public product listing also supports `search`, `category`, `sort`, `featured`, `trending`, `bestseller`, `minPrice`, and `maxPrice`.

## Deploy to Vercel + MongoDB Atlas

1. Create a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and database user.
2. Allow network access from anywhere (`0.0.0.0/0`) so Vercel serverless functions can connect.
3. Push this repository to GitHub.
4. Import the project in [Vercel](https://vercel.com).
   - Set **Root Directory** to the repository root. Leave it empty. Do not set it to `frontend`.
   - Set **Framework Preset** to **Other**.
   - If a previous deploy failed with `frontend/frontend/package.json`, open **Settings → Build and Deployment → Root Directory**, clear `frontend`, save, and redeploy.
5. Add environment variables in Vercel:

```
MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/lumiere_beauty?retryWrites=true&w=majority
JWT_SECRET=a-long-random-production-secret
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=your-admin@email.com
ADMIN_PASSWORD=a-strong-password
CLIENT_ORIGIN=https://your-project.vercel.app
NODE_ENV=production
```

6. Deploy. Vercel will give you a free `*.vercel.app` subdomain.

On first request, the API seeds sample products and creates the admin account if they do not already exist.

Never put `MONGODB_URI`, `JWT_SECRET`, or `ADMIN_PASSWORD` in frontend code.

## Affiliate links

Product purchase buttons open the stored `affiliateUrl` in a new tab with `rel="noopener noreferrer sponsored"`. Replace sample retailer URLs with your own affiliate links from the admin dashboard.
