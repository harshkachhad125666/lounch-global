# Inventory & Billing Management Website

A production-ready full-stack inventory and billing system for small retailers.

## Tech Stack

- Frontend: React, Tailwind CSS, React Router, Axios, Chart.js
- Backend: Node.js, Express.js, JWT Authentication
- Database: PostgreSQL on Supabase
- Deployment: Vercel for frontend, Render for backend

## Project Structure

```text
inventory-billing/
├── client/                 # React frontend
├── server/                 # Express backend
├── docs/                   # API documentation
└── database/               # SQL schema
```

## Features

- Secure admin authentication with JWT
- Dashboard with sales KPIs and charts
- Product CRUD with low stock alerts
- Billing and invoice generation
- Sales and revenue analytics
- Search, filters, pagination, dark mode
- Export products to CSV/Excel-friendly format
- PDF invoice download and print support

## Local Setup

### 1. Create Supabase project

Run the SQL inside [database/schema.sql](./database/schema.sql) in your Supabase SQL editor.

### 2. Configure backend

Copy `server/.env.example` to `server/.env` and fill in your values.

### 3. Configure frontend

Copy `client/.env.example` to `client/.env` and set the API URL.

### 4. Install dependencies

```bash
cd server
npm install

cd ../client
npm install
```

### 5. Start development servers

```bash
cd server
npm run dev

cd ../client
npm run dev
```

## Deployment

- Frontend guide: [client/README.md](./client/README.md)
- Backend guide: [server/README.md](./server/README.md)

## Beginner Notes

- Each file contains short comments where logic may be confusing.
- API flow is documented in [docs/API.md](./docs/API.md).
- Database structure is documented in [database/schema.sql](./database/schema.sql).
