# 🚀 Quick API Testing Guide

## Step 1: Start the Server
```bash
cd c:\Users\user\OneDrive\Desktop\fullstacktharun\server
npm run dev
```

Server runs on: `http://localhost:5000`

---

## Step 2: Test Health Check
```bash
GET http://localhost:5000/
```
Expected response:
```json
{
  "success": true,
  "message": "E-commerce API is running",
  "version": "1.0.0"
}
```

---

## Step 3: Login with Sample User

**Request:**
```http
POST http://localhost:5000/api/auth/login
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
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**⚠️ IMPORTANT:** Copy the token from the response!

---

## Step 4: Get All Products (Public)
```bash
GET http://localhost:5000/api/products
```

Filter by category:
```bash
GET http://localhost:5000/api/products?category=Mobiles
```

Sort by price:
```bash
GET http://localhost:5000/api/products?sort=price-asc
```

---

## Step 5: Test Cart Operations (Requires Token)

**Get Your Cart:**
```http
GET http://localhost:5000/api/cart
Authorization: Bearer YOUR_TOKEN_HERE
```

**Add Product to Cart:**
```http
POST http://localhost:5000/api/cart/PRODUCT_ID
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "quantity": 2
}
```

Replace `PRODUCT_ID` with an actual product ID from the products list.

---

## Step 6: Apply Coupon

**Request:**
```http
POST http://localhost:5000/api/cart/apply-coupon
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "couponCode": "tjay21"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Coupon applied successfully",
  "data": {
    "totalAmount": 10000,
    "discount": 3000,
    "finalAmount": 7000,
    "couponDetails": {
      "discount": 30,
      "description": "30% OFF"
    }
  }
}
```

---

## Step 7: Create an Order

**Request:**
```http
POST http://localhost:5000/api/orders
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "items": [
    {
      "product": "PRODUCT_ID_1",
      "quantity": 1
    },
    {
      "product": "PRODUCT_ID_2",
      "quantity": 2
    }
  ],
  "couponCode": "tjay21",
  "paymentMethod": "cod",
  "shippingAddress": {
    "street": "123 Main Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001",
    "country": "India"
  }
}
```

---

## Step 8: View Your Orders

**Request:**
```http
GET http://localhost:5000/api/orders/my-orders
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 🔑 Admin Operations

Login with admin credentials:
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### Create New Product (Admin Only)
```http
POST http://localhost:5000/api/products
Authorization: Bearer ADMIN_TOKEN_HERE
Content-Type: application/json

{
  "name": "Test Product",
  "category": "Mobiles",
  "price": 29999,
  "originalPrice": 39999,
  "discount": "25%",
  "rating": 4.5,
  "delivery": "Free Delivery",
  "tag": "Trending",
  "image": "https://images.unsplash.com/photo-1592286927505-1def25115558?w=300&h=300&fit=crop",
  "stock": 100
}
```

### Update Order Status (Admin Only)
```http
PUT http://localhost:5000/api/orders/ORDER_ID/status
Authorization: Bearer ADMIN_TOKEN_HERE
Content-Type: application/json

{
  "status": "confirmed"
}
```

Available statuses: `pending`, `confirmed`, `processing`, `shipped`, `delivered`, `cancelled`

---

## 🧪 Common Test Scenarios

### Scenario 1: Complete User Journey
1. Signup → Login → Browse Products → Add to Cart → Apply Coupon → Create Order → View Orders

### Scenario 2: Cart Management
1. Login → Add multiple items → Update quantity → Remove item → Clear cart

### Scenario 3: Admin Workflow
1. Login as admin → Create product → Update product → View all orders → Update order status

---

## ⚠️ Common Errors & Solutions

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please login."
}
```
**Solution:** Add `Authorization: Bearer <token>` header

### 404 Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```
**Solution:** Check if the product ID exists

### 400 Bad Request (Validation Error)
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
**Solution:** Fix the validation errors in your request

---

## 📊 Available Product Categories

- Mobiles
- Laptops
- Fashion
- Home
- Watches
- Audio
- Cameras
- Gaming

---

## 🎯 Postman Collection Setup

1. Create a new collection in Postman
2. Add base URL: `http://localhost:5000/api`
3. Create requests for each endpoint
4. Save token in environment variable after login
5. Use `{{token}}` in Authorization headers

---

## 💡 Pro Tips

1. **Save tokens** - After login, save the JWT token for subsequent requests
2. **Use environment variables** - Store base URL and token in Postman environments
3. **Check MongoDB** - Use MongoDB Compass to verify data
4. **Read logs** - Server logs show all incoming requests
5. **Test edge cases** - Try invalid emails, wrong passwords, expired tokens

---

## 🔍 Debugging Tips

### Server Logs
The server logs every request:
```
2024-03-27T12:34:56.789Z - POST /api/auth/login
2024-03-27T12:34:57.123Z - GET /api/products
```

### Database Verification
Connect to MongoDB Atlas or use Compass to verify:
- Users are created correctly
- Products are seeded
- Orders are being stored
- Carts are updated

---

## ✅ Testing Checklist

- [ ] Health check endpoint works
- [ ] Can signup new user
- [ ] Can login with sample users
- [ ] Can view all products
- [ ] Can filter by category
- [ ] Can search products
- [ ] Can add items to cart (with token)
- [ ] Can update cart quantity
- [ ] Can remove items from cart
- [ ] Can apply coupon code
- [ ] Can create order
- [ ] Can view order history
- [ ] Admin can create products
- [ ] Admin can update order status

---

**Happy Testing! 🎉**
