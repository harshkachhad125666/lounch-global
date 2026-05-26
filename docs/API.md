# API Documentation

Base URL example:

```text
http://localhost:5000/api
```

## Authentication

### POST `/register` or `/auth/register`

Create the first admin user.

Request:

```json
{
  "name": "Store Admin",
  "email": "admin@example.com",
  "password": "Password@123"
}
```

### POST `/login` or `/auth/login`

Request:

```json
{
  "email": "admin@example.com",
  "password": "Password@123"
}
```

Response:

```json
{
  "token": "jwt-token",
  "user": {
    "id": "uuid",
    "name": "Store Admin",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

## Products

All product routes require:

```text
Authorization: Bearer <token>
```

### GET `/products`

Query params:

- `page`
- `limit`
- `search`
- `category`
- `lowStock=true`

### POST `/products`

```json
{
  "name": "Rice Bag",
  "categoryId": "uuid",
  "price": 50,
  "quantity": 20,
  "supplier": "ABC Wholesalers",
  "barcode": "1234567890"
}
```

### PUT `/products/:id`

Same body as create route.

### DELETE `/products/:id`

Deletes a product.

## Categories

### GET `/categories`

Returns all categories for filters and forms.

### POST `/categories`

```json
{
  "name": "Groceries",
  "description": "Daily retail items"
}
```

## Billing

### POST `/billing/bill`

```json
{
  "customerName": "Rahul",
  "gstRate": 18,
  "items": [
    {
      "productId": "uuid",
      "quantity": 2
    }
  ]
}
```

### GET `/billing/bills`

Returns recent invoices with nested items.

## Analytics

### GET `/analytics/summary`

Dashboard totals, low stock, and recent bills.

### GET `/analytics/sales`

Monthly sales and daily sales trends.

### GET `/analytics/revenue`

Revenue by month, best-selling items, and category analytics.
