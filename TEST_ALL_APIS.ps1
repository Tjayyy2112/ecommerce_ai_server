# 🧪 Complete API Test Script

## Test All Endpoints

Run these commands in a new PowerShell window to verify your backend is fully functional.

---

## 1️⃣ Health Check

```powershell
curl http://localhost:5000/
```

**Expected Response:**
```json
{
  "success": true,
  "message": "E-commerce API is running",
  "version": "1.0.0"
}
```

---

## 2️⃣ Authentication Tests

### Signup New User
```powershell
curl -X POST http://localhost:5000/api/auth/signup `
-H "Content-Type: application/json" `
-d '{"name":"Test User","email":"test@example.com","phone":"9876543210","password":"test123"}'
```

### Login with Sample User
```powershell
$loginResponse = curl -X POST http://localhost:5000/api/auth/login `
-H "Content-Type: application/json" `
-d '{"email":"john@example.com","password":"password123"}' | ConvertFrom-Json

$token = $loginResponse.data.token
Write-Host "Token: $token"
```

### Get Current User (Protected Route)
```powershell
curl http://localhost:5000/api/auth/me `
-H "Authorization: Bearer $token"
```

---

## 3️⃣ Product Tests (Public)

### Get All Products
```powershell
curl http://localhost:5000/api/products
```

### Get Products by Category (Mobiles)
```powershell
curl http://localhost:5000/api/products/category/Mobiles
```

### Get Single Product
```powershell
curl http://localhost:5000/api/products/first_product_id_here
```

### Search Products
```powershell
curl "http://localhost:5000/api/products/search?q=laptop"
```

### Filter and Sort Products
```powershell
curl "http://localhost:5000/api/products?category=Laptops&sort=price-asc&limit=5"
```

---

## 4️⃣ Cart Tests (Requires Auth)

### Get My Cart
```powershell
curl http://localhost:5000/api/cart `
-H "Authorization: Bearer $token"
```

### Add Product to Cart
```powershell
# First, get a product ID from the products list
curl -X POST http://localhost:5000/api/cart/SOME_PRODUCT_ID `
-H "Authorization: Bearer $token" `
-H "Content-Type: application/json" `
-d '{"quantity":2}'
```

### Update Cart Item
```powershell
curl -X PUT http://localhost:5000/api/cart/SAME_PRODUCT_ID `
-H "Authorization: Bearer $token" `
-H "Content-Type: application/json" `
-d '{"quantity":3}'
```

### Apply Coupon
```powershell
curl -X POST http://localhost:5000/api/cart/apply-coupon `
-H "Authorization: Bearer $token" `
-H "Content-Type: application/json" `
-d '{"couponCode":"tjay21"}'
```

### Remove from Cart
```powershell
curl -X DELETE http://localhost:5000/api/cart/SAME_PRODUCT_ID `
-H "Authorization: Bearer $token"
```

### Clear Cart
```powershell
curl -X DELETE http://localhost:5000/api/cart `
-H "Authorization: Bearer $token"
```

---

## 5️⃣ Order Tests (Requires Auth)

### Create Order
```powershell
curl -X POST http://localhost:5000/api/orders `
-H "Authorization: Bearer $token" `
-H "Content-Type: application/json" `
-d '{
  "items": [
    {
      "product": "PRODUCT_ID_FROM_STEP_ABOVE",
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
}'
```

### Get My Orders
```powershell
curl http://localhost:5000/api/orders/my-orders `
-H "Authorization: Bearer $token"
```

### Get Order Details
```powershell
curl http://localhost:5000/api/orders/ORDER_ID_FROM_RESPONSE `
-H "Authorization: Bearer $token"
```

### Cancel Order
```powershell
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/cancel `
-H "Authorization: Bearer $token"
```

---

## 6️⃣ Admin Tests

### Login as Admin
```powershell
$adminLoginResponse = curl -X POST http://localhost:5000/api/auth/login `
-H "Content-Type: application/json" `
-d '{"email":"admin@example.com","password":"admin123"}' | ConvertFrom-Json

$adminToken = $adminLoginResponse.data.token
Write-Host "Admin Token: $adminToken"
```

### Get All Orders (Admin Only)
```powershell
curl "http://localhost:5000/api/orders?status=pending&limit=10" `
-H "Authorization: Bearer $adminToken"
```

### Update Order Status (Admin Only)
```powershell
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/status `
-H "Authorization: Bearer $adminToken" `
-H "Content-Type: application/json" `
-d '{"status":"confirmed"}'
```

### Create New Product (Admin Only)
```powershell
curl -X POST http://localhost:5000/api/products `
-H "Authorization: Bearer $adminToken" `
-H "Content-Type: application/json" `
-d '{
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
}'
```

### Update Product (Admin Only)
```powershell
curl -X PUT http://localhost:5000/api/products/PRODUCT_ID `
-H "Authorization: Bearer $adminToken" `
-H "Content-Type: application/json" `
-d '{"price": 27999, "stock": 150}'
```

### Delete Product (Admin Only)
```powershell
curl -X DELETE http://localhost:5000/api/products/PRODUCT_ID `
-H "Authorization: Bearer $adminToken"
```

---

## ✅ Quick Validation Checklist

After running all tests, verify:

- [ ] Health check returns success
- [ ] Can signup new user
- [ ] Can login with sample users
- [ ] Can view all products
- [ ] Can filter by category
- [ ] Can search products
- [ ] Can add items to cart (with token)
- [ ] Can update cart quantity
- [ ] Can apply coupon codes
- [ ] Can remove items from cart
- [ ] Can create orders
- [ ] Can view order history
- [ ] Admin can create/update/delete products
- [ ] Admin can update order status

---

## 🔍 Expected Responses

All responses follow this format:

**Success:**
```json
{
  "success": true,
  "message": "...",
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description"
}
```

**Validation Error:**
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

## 📊 Valid Coupon Codes

- `tjay21` → 30% OFF
- `WELCOME50` → 50% OFF
- `SAVE20` → 20% OFF

---

## 🎯 Sample Test Data

**Users:**
- john@example.com / password123 (user)
- jane@example.com / password123 (user)
- admin@example.com / admin123 (admin)

**Categories:**
- Mobiles
- Laptops
- Fashion
- Home
- Watches
- Audio
- Cameras
- Gaming

**Total Products:** 23 items across all categories

---

**Run these tests to verify your complete backend is working perfectly!** 🚀
