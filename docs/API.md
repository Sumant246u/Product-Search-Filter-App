# API Reference

Base URL: `http://localhost:5000` (or your `VITE_API_URL`)

All product routes are prefixed with `/api/products`.

---

## Products

### List products (with search, filter, sort)

```http
GET /api/products
```

**Query parameters**

| Parameter   | Type   | Description                                      |
|------------|--------|--------------------------------------------------|
| `search`   | string | Full-text search on name and description         |
| `category` | string | Filter: `mobile`, `laptop`, or `watch`           |
| `minPrice` | number | Minimum price                                    |
| `maxPrice` | number | Maximum price                                    |
| `rating`   | number | Minimum rating                                   |
| `sort`     | string | `low-high`, `high-low`, or `newest`              |
| `page`     | number | Page number (default: `1`)                       |
| `limit`    | number | Items per page (default: `10`)                   |

**Success response** `200`

```json
{
  "success": true,
  "totalProducts": 12,
  "currentPage": 1,
  "totalPages": 2,
  "products": [
    {
      "_id": "...",
      "name": "iPhone 15",
      "description": "...",
      "category": "mobile",
      "price": "79999",
      "rating": "4.5",
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

---

### Get single product

```http
GET /api/products/:id
```

**Success response** `200`

```json
{
  "success": true,
  "product": { ... }
}
```

**Error** `404` — product not found

---

### Create product

```http
POST /api/products
Content-Type: application/json
```

**Body**

| Field         | Type   | Required | Notes                          |
|---------------|--------|----------|--------------------------------|
| `name`        | string | yes      |                                |
| `description` | string | no       |                                |
| `category`    | string | yes      | `mobile`, `laptop`, or `watch` |
| `price`       | string | yes      |                                |
| `rating`      | string | no       | Default: `0`                   |

**Success response** `201`

```json
{
  "success": true,
  "product": { ... }
}
```

**Error** `500` — validation failed (e.g. missing `category`)

---

### Update product

```http
PUT /api/products/:id
Content-Type: application/json
```

**Body:** same fields as create (partial updates supported by Mongoose).

**Success response** `200`

```json
{
  "success": true,
  "product": { ... }
}
```

---

### Delete product

```http
DELETE /api/products/:id
```

**Success response** `200`

```json
{
  "success": true,
  "message": "Product deleted"
}
```

---

## Health check

```http
GET /
```

Returns plain text: `API Running`

---

## Error format

Failed requests typically return:

```json
{
  "success": false,
  "message": "Error description"
}
```
