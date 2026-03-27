# E-commerce API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication Endpoints

### 1. Signup User
```http
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123"
}
```

### 2. Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 3. Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### 4. Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "9876543211"
}
```

---

## Product Endpoints (Public)

### 1. Get All Products
```http
GET /api/products
GET /api/products?category=Mobiles&sort=price-asc&limit=10&page=1
```

**Query Parameters:**
- `category`: Filter by category (Mobiles, Laptops, Fashion, Home, Watches, Audio, Cameras, Gaming)
- `sort`: Sort options (price-asc, price-desc, rating)
- `limit`: Number of products per page (default: 20)
- `page`: Page number (default: 1)

### 2. Get Product by ID
```http
GET /api/products/:id
```

### 3. Get Products by Category
```http
GET /api/products/category/:category
```

### 4. Search Products
```http
GET /api/products/search?q=laptop
```

---

## Cart Endpoints (Protected)

**Header Required:**
```
Authorization: Bearer <token>
```

### 1. Get User's Cart
```http
GET /api/cart
```

### 2. Add Item to Cart
```http
POST /api/cart/:productId
Content-Type: application/json

{
  "quantity": 2
}
```

### 3. Update Cart Item Quantity
```http
PUT /api/cart/:productId
Content-Type: application/json

{
  "quantity": 3
}
```

### 4. Remove Item from Cart
```http
DELETE /api/cart/:productId
```

### 5. Clear Cart
```http
DELETE /api/cart
```

### 6. Apply Coupon
```http
POST /api/cart/apply-coupon
Content-Type: application/json

{
  "couponCode": "tjay21"
}
```

**Valid Coupons:**
- `tjay21` - 30% OFF
- `WELCOME50` - 50% OFF
- `SAVE20` - 20% OFF

---

## Order Endpoints (Protected)

**Header Required:**
```
Authorization: Bearer <token>
```

### 1. Create New Order
```http
POST /api/orders
Content-Type: application/json

{
  "items": [
    {
      "product": "65f1234567890abcdef12345",
      "quantity": 2
    },
    {
      "product": "65f1234567890abcdef12346",
      "quantity": 1
    }
  ],
  "couponCode": "tjay21",
  "paymentMethod": "cod",
  "shippingAddress": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001",
    "country": "India"
  }
}
```

### 2. Get My Orders
```http
GET /api/orders/my-orders
```

### 3. Get Order by ID
```http
GET /api/orders/:id
```

### 4. Cancel Order
```http
PUT /api/orders/:id/cancel
```

---

## Admin Endpoints

**Header Required:**
```
Authorization: Bearer <admin-token>
```

### 1. Get All Orders (Admin)
```http
GET /api/orders
GET /api/orders?status=pending&limit=20&page=1
```

### 2. Update Order Status (Admin)
```http
PUT /api/orders/:id/status
Content-Type: application/json

{
  "status": "confirmed"
}
```

**Order Status Options:**
- pending
- confirmed
- processing
- shipped
- delivered
- cancelled

### 3. Create Product (Admin)
```http
POST /api/products
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "New Product",
  "category": "Mobiles",
  "price": 29999,
  "originalPrice": 39999,
  "discount": "25%",
  "rating": 4.5,
  "delivery": "Free Delivery",
  "tag": "Trending",
  "image": "https://example.com/image.jpg",
  "stock": 100,
  "description": "Product description"
}
```

### 4. Update Product (Admin)
```http
PUT /api/products/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "price": 27999,
  "stock": 150
}
```

### 5. Delete Product (Admin)
```http
DELETE /api/products/:id
Authorization: Bearer <admin-token>
```

---

## Sample Test Users

After running `npm run seed`, you can use these credentials:

1. **Regular User:**
   - Email: `john@example.com`
   - Password: `password123`
   - Role: user

2. **Regular User:**
   - Email: `jane@example.com`
   - Password: `password123`
   - Role: user

3. **Admin User:**
   - Email: `admin@example.com`
   - Password: `admin123`
   - Role: admin

---

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

For validation errors:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

---

## HTTP Status Codes

- `200 OK` - Successful request
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid input or validation error
- `401 Unauthorized` - Missing or invalid authentication
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

---

## Notes

1. All timestamps are in ISO 8601 format
2. Currency is in INR (₹)
3. All protected routes require JWT token in Authorization header
4. Token expires after 30 days by default
5. MongoDB database name: `ecommerceai`
