# Planned AWS EC2 + Amazon DynamoDB Architecture

> **Status:** Planning blueprint only. AWS EC2 and Amazon DynamoDB are **NOT connected** to the frontend prototype yet. Currently all interactive state is stored locally in the browser (`localStorage`).

## Target Architecture

```
[ Browser (React/Vite Frontend) ]
            │
            │  HTTPS (REST JSON API)
            ▼
[ AWS EC2 Instance (Ubuntu + Nginx + Node.js/Express) ]
            │
            │  IAM Role (No hardcoded AWS access keys!)
            ▼
[ Amazon DynamoDB Tables ]
   ├── NivrittiProducts
   ├── NivrittiOrders
   ├── NivrittiCustomers
   └── NivrittiNewsletter
```

## Recommended DynamoDB Table Schemas

### 1. `NivrittiProducts`
- **Partition Key:** `productId` (String, e.g., `niv-gld-001`)
- **Attributes:** `sku`, `name`, `collection` (`gold` | `diamond` | `bridal`), `category`, `purity`, `weightGrams`, `makingChargePercent`, `stoneValue`, `diamondInfo` (Map, optional), `description`, `imageUrl`, `isBestseller` (Boolean)
- **Optional GSI:** `collection-category-index` for fast collection & category filtering.

### 2. `NivrittiOrders`
- **Partition Key:** `orderId` (String, e.g., `NIV-102938`)
- **Sort Key:** `createdAt` (ISO String)
- **Attributes:** `customer` (Map), `items` (List), `totals` (Map), `status`, `timeline` (List)

### 3. `NivrittiCustomers`
- **Partition Key:** `email` (String)
- **Attributes:** `fullName`, `preferredCity`, `wishlistProductIds` (String Set)

### 4. `NivrittiNewsletter`
- **Partition Key:** `email` (String)
- **Attributes:** `subscribedAt` (ISO String)

## Connecting the Frontend Later
Open [`src/services/api.js`](../src/services/api.js) and replace the local demo implementations with `fetch()` requests pointing to `import.meta.env.VITE_API_BASE_URL`:
- `GET  /api/products`
- `GET  /api/products/:id`
- `POST /api/orders`
- `POST /api/newsletter`

Always attach an **IAM Role** directly to your EC2 instance instead of pasting `AWS_ACCESS_KEY_ID` or `AWS_SECRET_ACCESS_KEY` into any frontend or backend file.
