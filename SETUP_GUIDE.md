# E-commerce Backend Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- Git (optional)

### Installation Steps

1. **Navigate to server directory**
   ```bash
   cd c:\Users\user\OneDrive\Desktop\fullstacktharun\server
   ```

2. **Install dependencies** (already done)
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Edit the `.env` file and update your MongoDB connection string:
   ```env
   MONGO_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/ecommerceai
   ```

4. **Seed the database with sample data**
   ```bash
   npm run seed
   ```

   This will create:
   - 3 sample users (including 1 admin)
   - 24 products across all categories

5. **Start the development server**
   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:5000`

---

## 📋 Sample User Credentials

After running the seed script, use these credentials for testing:

### Regular Users
1. **John Doe**
   - Email: `john@example.com`
   - Password: `password123`
   - Role: user

2. **Jane Smith**
   - Email: `jane@example.com`
   - Password: `password123`
   - Role: user

### Admin User
3. **Admin User**
   - Email: `admin@example.com`
   - Password: `admin123`
   - Role: admin

---

## 📁 Project Structure

```
server/
├── config/              # Configuration files
├── controllers/         # Route controllers
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   └── orderController.js
├── middleware/          # Custom middleware
│   ├── auth.js         # JWT authentication
│   ├── error.js        # Error handling
│   └── validate.js     # Validation middleware
├── models/             # Mongoose models
│   ├── User.js
│   ├── Product.js
│   └── Order.js
├── routes/             # API routes
│   ├── auth.js
│   ├── products.js
│   ├── cart.js
│   └── orders.js
├── db/                 # Database configuration
│   └── connect.js
├── utils/              # Utility functions
│   ├── helpers.js
│   └── validators.js
├── .env               # Environment variables
├── .env.example       # Example environment file
├── index.js           # Main application entry point
├── seed.js            # Database seeding script
└── package.json
```

---

## 🔑 API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)
- `PUT /api/auth/change-password` - Change password (Protected)

### Product Routes (Public)
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/search?q=query` - Search products

### Cart Routes (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/:productId` - Add item to cart
- `PUT /api/cart/:productId` - Update cart item quantity
- `DELETE /api/cart/:productId` - Remove item from cart
- `DELETE /api/cart` - Clear cart
- `POST /api/cart/apply-coupon` - Apply coupon code

### Order Routes (Protected)
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/cancel` - Cancel order

### Admin Routes (Protected - Admin Only)
- `GET /api/orders` - Get all orders
- `PUT /api/orders/:id/status` - Update order status
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

---

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

You'll receive the token after successful login/signup.

---

## 💳 Available Coupons

- `tjay21` - 30% OFF
- `WELCOME50` - 50% OFF
- `SAVE20` - 20% OFF

---

## 🛠️ Development Commands

```bash
# Start server in development mode (with auto-reload)
npm run dev

# Start server in production mode
npm start

# Seed database with sample data
npm run seed
```

---

## 🌐 Connecting Frontend

Update your React app's API base URL to:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

Make sure to include the JWT token in all authenticated requests:
```javascript
const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
};
```

---

## 📝 MongoDB Setup

### Using MongoDB Atlas (Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password
6. Update the `MONGO_URI` in `.env` file

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ecommerceai?retryWrites=true&w=majority
```

### Using Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. Update `.env`:
   ```
   MONGO_URI=mongodb://localhost:27017/ecommerceai
   ```

---

## ✅ Testing the API

### Test with curl:

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Get Products:**
```bash
curl http://localhost:5000/api/products
```

**Get Cart (requires token):**
```bash
curl -X GET http://localhost:5000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🐛 Troubleshooting

### Port already in use
If port 5000 is busy, change it in `.env`:
```env
PORT=5001
```

### MongoDB connection error
- Check your connection string in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify MongoDB username and password

### CORS issues with frontend
Make sure your React app is making requests to the correct URL and the backend has CORS enabled (it does by default).

---

## 📚 Additional Resources

- [API Reference Documentation](./API_REFERENCE.md)
- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT.io](https://jwt.io/)

---

## 🎯 Next Steps

1. ✅ Backend server is ready
2. ✅ Database is seeded with products and users
3. ⏭️ Connect your React frontend to the backend
4. ⏭️ Test all API endpoints
5. ⏭️ Start building additional features!

---

## 📞 Support

For any issues or questions, check the API_REFERENCE.md file for detailed endpoint documentation.

Happy Coding! 🚀
