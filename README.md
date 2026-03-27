# 🛒 E-commerce Backend API

Enterprise-level Express.js backend for your e-commerce application built with MVC architecture.

## ⚡ Quick Start

```bash
# Install dependencies (if not done)
npm install

# Update MongoDB URI in .env file
# MONGO_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/ecommerceai

# Seed database with sample users and products
npm run seed

# Start development server
npm run dev
```

Server will run on: **http://localhost:5000**

---

## 📋 What's Included

### 🔐 Authentication
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access (user/admin)

### 🛍️ E-commerce Features
- Product catalog with 8 categories
- Shopping cart management
- Coupon code system (tjay21, WELCOME50, SAVE20)
- Order creation and tracking
- Stock management

### 🔒 Security
- Input validation
- SQL injection prevention
- CORS enabled
- Environment variable protection

---

## 📁 Project Structure

```
server/
├── controllers/     # Business logic
├── models/         # Database schemas
├── routes/         # API endpoints
├── middleware/     # Auth, validation, error handling
├── utils/          # Helper functions
├── db/             # Database connection
├── index.js        # Main entry point
└── seed.js         # Database seeding
```

---

## 👥 Sample Users (After Running seed)

### Regular Users
- john@example.com / password123
- jane@example.com / password123

### Admin User
- admin@example.com / admin123

---

## 📡 API Endpoints

### Public Routes
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `GET /api/products/category/:category` - Filter by category
- `GET /api/products/search?q=query` - Search products

### Protected Routes (Requires JWT Token)
- `GET /api/cart` - Get cart
- `POST /api/cart/:productId` - Add to cart
- `PUT /api/cart/:productId` - Update quantity
- `DELETE /api/cart/:productId` - Remove item
- `POST /api/cart/apply-coupon` - Apply coupon
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - View orders

### Admin Routes
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/orders` - Get all orders
- `PUT /api/orders/:id/status` - Update order status

---

## 💻 Available Scripts

```bash
npm run dev      # Start with auto-reload (development)
npm start        # Start production server
npm run seed     # Seed database with sample data
```

---

## 🔧 Environment Setup

Create `.env` file with:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/ecommerceai
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=30d
```

---

## 📚 Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Complete setup instructions
- **[API_REFERENCE.md](./API_REFERENCE.md)** - Detailed API documentation
- **[QUICK_TEST_GUIDE.md](./QUICK_TEST_GUIDE.md)** - API testing examples
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Project overview

---

## 🧪 Testing

Use Postman, Thunder Client, or curl to test endpoints.

**Example - Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

---

## 🌐 Frontend Integration

Update your React app's API base URL:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

Include JWT token in authenticated requests:
```javascript
headers: {
  'Authorization': `Bearer ${token}`
}
```

---

## 📊 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator
- **CORS:** cors middleware

---

## ✅ Best Practices Implemented

- ✅ MVC architecture
- ✅ Async/await throughout
- ✅ Error handling middleware
- ✅ Input validation
- ✅ Secure password storage
- ✅ JWT best practices
- ✅ RESTful API design
- ✅ Modular code structure
- ✅ DRY principles
- ✅ Environment configuration

---

## 🎯 Next Steps

1. Update MongoDB URI in `.env`
2. Run `npm run seed` to populate database
3. Run `npm run dev` to start server
4. Connect your React frontend
5. Test all endpoints

---

## 📞 Support & Resources

- Check [QUICK_TEST_GUIDE.md](./QUICK_TEST_GUIDE.md) for testing examples
- See [API_REFERENCE.md](./API_REFERENCE.md) for complete endpoint documentation
- Review [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup instructions

---

## 🎉 Ready to Go!

Your enterprise-level e-commerce backend is complete and ready for integration!

**Built with ❤️ using Express.js, MongoDB, and Mongoose**
