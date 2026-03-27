const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

// Load env vars
dotenv.config();

// Sample users data
const users = [
  {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '9876543210',
    password: 'password123',
    role: 'user',
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '9876543211',
    password: 'password123',
    role: 'user',
  },
  {
    name: 'Admin User',
    email: 'admin@example.com',
    phone: '9876543212',
    password: 'admin123',
    role: 'admin',
  },
];

// Sample products data (from your frontend)
const products = [
  // MOBILES
  {
    name: 'iPhone 15 Pro Max',
    category: 'Mobiles',
    price: 89999,
    originalPrice: 119999,
    discount: '25%',
    rating: 4.8,
    reviews: 5234,
    delivery: 'Free Delivery',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=300&h=300&fit=crop',
    stock: 50,
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Mobiles',
    price: 74999,
    originalPrice: 99999,
    discount: '25%',
    rating: 4.7,
    reviews: 4156,
    delivery: 'Free Delivery',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1705585174953-9b2aa8afc174?w=300&h=300&fit=crop',
    stock: 75,
  },
  {
    name: 'OnePlus 12',
    category: 'Mobiles',
    price: 49999,
    originalPrice: 74999,
    discount: '33%',
    rating: 4.6,
    reviews: 3427,
    delivery: 'Free Delivery',
    tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    stock: 60,
  },
  {
    name: 'Google Pixel 8',
    category: 'Mobiles',
    price: 54999,
    originalPrice: 79999,
    discount: '31%',
    rating: 4.7,
    reviews: 2891,
    delivery: 'Free Delivery',
    tag: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=300&fit=crop',
    stock: 40,
  },

  // LAPTOPS
  {
    name: 'MacBook Pro 16"',
    category: 'Laptops',
    price: 199999,
    originalPrice: 249999,
    discount: '20%',
    rating: 4.9,
    reviews: 3456,
    delivery: 'Free Delivery',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop',
    stock: 30,
  },
  {
    name: 'Dell XPS 15',
    category: 'Laptops',
    price: 149999,
    originalPrice: 189999,
    discount: '21%',
    rating: 4.7,
    reviews: 2876,
    delivery: 'Free Delivery',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop',
    stock: 45,
  },
  {
    name: 'HP Pavilion 15',
    category: 'Laptops',
    price: 64999,
    originalPrice: 89999,
    discount: '28%',
    rating: 4.5,
    reviews: 1234,
    delivery: 'Free Delivery',
    tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop',
    stock: 55,
  },
  {
    name: 'Lenovo ThinkPad X1',
    category: 'Laptops',
    price: 109999,
    originalPrice: 139999,
    discount: '21%',
    rating: 4.6,
    reviews: 2341,
    delivery: 'Free Delivery',
    tag: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=300&h=300&fit=crop',
    stock: 35,
  },

  // FASHION
  {
    name: 'Premium Leather Jacket',
    category: 'Fashion',
    price: 8999,
    originalPrice: 14999,
    discount: '40%',
    rating: 4.6,
    reviews: 2134,
    delivery: 'Free Delivery',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1727515546577-f7d82a47b51d?w=300&h=300&fit=crop',
    stock: 100,
  },
  {
    name: 'Casual T-Shirt Pack',
    category: 'Fashion',
    price: 1499,
    originalPrice: 2999,
    discount: '50%',
    rating: 4.4,
    reviews: 5634,
    delivery: 'Free Delivery',
    tag: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    stock: 200,
  },
  {
    name: 'Formal Blazer',
    category: 'Fashion',
    price: 5999,
    originalPrice: 10999,
    discount: '45%',
    rating: 4.7,
    reviews: 1856,
    delivery: 'Free Delivery',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=300&fit=crop',
    stock: 80,
  },

  // HOME
  {
    name: 'Smart LED Bulb Set',
    category: 'Home',
    price: 2499,
    originalPrice: 4999,
    discount: '50%',
    rating: 4.7,
    reviews: 4567,
    delivery: 'Free Delivery',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1711006155490-ec01a0ecf0de?w=300&h=300&fit=crop',
    stock: 150,
  },
  {
    name: 'Multi-Function Air Fryer',
    category: 'Home',
    price: 4999,
    originalPrice: 7999,
    discount: '37%',
    rating: 4.5,
    reviews: 2341,
    delivery: 'Free Delivery',
    tag: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=300&h=300&fit=crop',
    stock: 70,
  },
  {
    name: 'Robot Vacuum Cleaner',
    category: 'Home',
    price: 12999,
    originalPrice: 19999,
    discount: '35%',
    rating: 4.6,
    reviews: 1876,
    delivery: 'Free Delivery',
    tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&h=300&fit=crop',
    stock: 40,
  },

  // WATCHES
  {
    name: 'Premium Leather Watch',
    category: 'Watches',
    price: 2999,
    originalPrice: 4999,
    discount: '40%',
    rating: 4.8,
    reviews: 2458,
    delivery: 'Free Delivery',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    stock: 90,
  },
  {
    name: 'Smart Watch Pro',
    category: 'Watches',
    price: 4999,
    originalPrice: 8999,
    discount: '44%',
    rating: 4.7,
    reviews: 1856,
    delivery: 'Free Delivery',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&h=300&fit=crop',
    stock: 65,
  },
  {
    name: 'Sports Digital Watch',
    category: 'Watches',
    price: 1999,
    originalPrice: 3499,
    discount: '43%',
    rating: 4.5,
    reviews: 2876,
    delivery: 'Free Delivery',
    tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=300&h=300&fit=crop',
    stock: 120,
  },

  // AUDIO
  {
    name: 'Wireless Headphones',
    category: 'Audio',
    price: 3499,
    originalPrice: 6999,
    discount: '50%',
    rating: 4.9,
    reviews: 5634,
    delivery: 'Free Delivery',
    tag: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    stock: 100,
  },
  {
    name: 'Noise Cancelling Earbuds',
    category: 'Audio',
    price: 2999,
    originalPrice: 5999,
    discount: '50%',
    rating: 4.8,
    reviews: 4123,
    delivery: 'Free Delivery',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop',
    stock: 85,
  },
  {
    name: 'Bluetooth Speaker',
    category: 'Audio',
    price: 1499,
    originalPrice: 2999,
    discount: '50%',
    rating: 4.5,
    reviews: 2876,
    delivery: 'Free Delivery',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1589003077984-894e133da8ab?w=300&h=300&fit=crop',
    stock: 110,
  },

  // GAMING
  {
    name: 'PS5 Console',
    category: 'Gaming',
    price: 49999,
    originalPrice: 64999,
    discount: '23%',
    rating: 4.8,
    reviews: 2876,
    delivery: 'Free Delivery',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=300&h=300&fit=crop',
    stock: 25,
  },
  {
    name: 'Xbox Series X',
    category: 'Gaming',
    price: 54999,
    originalPrice: 69999,
    discount: '21%',
    rating: 4.7,
    reviews: 2134,
    delivery: 'Free Delivery',
    tag: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=300&h=300&fit=crop',
    stock: 30,
  },
  {
    name: 'Gaming Mouse Pro',
    category: 'Gaming',
    price: 2499,
    originalPrice: 4999,
    discount: '50%',
    rating: 4.6,
    reviews: 4321,
    delivery: 'Free Delivery',
    tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop',
    stock: 150,
  },
];

// Seed database function
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: 'ecommerceai',
    });
    console.log('✅ MongoDB Connected');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});

    // Insert users
    console.log('👥 Creating users...');
    const createdUsers = await User.insertMany(users);
    console.log(`✅ Created ${createdUsers.length} users`);
    console.log('\n📧 Sample Users:');
    createdUsers.forEach(user => {
      console.log(`   - Email: ${user.email}, Password: ${user.role === 'admin' ? 'admin123' : 'password123'}, Role: ${user.role}`);
    });

    // Insert products
    console.log('\n📦 Creating products...');
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Created ${createdProducts.length} products`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Users: ${createdUsers.length}`);
    console.log(`   - Products: ${createdProducts.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

// Run seed
seedDatabase();
