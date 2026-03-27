const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['Mobiles', 'Laptops', 'Fashion', 'Home', 'Watches', 'Audio', 'Cameras', 'Gaming'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: 0,
  },
  originalPrice: {
    type: Number,
    required: [true, 'Please provide an original price'],
    min: 0,
  },
  discount: {
    type: String,
    required: [true, 'Please provide a discount'],
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: 0,
    max: 5,
  },
  reviews: {
    type: Number,
    default: 0,
  },
  delivery: {
    type: String,
    default: 'Free Delivery',
  },
  tag: {
    type: String,
    enum: ['Premium', 'Best Seller', 'Trending', 'Hot Deal', 'Exclusive', 'Must Have'],
    default: 'Trending',
  },
  image: {
    type: String,
    required: [true, 'Please provide an image URL'],
  },
  stock: {
    type: Number,
    default: 100,
    min: 0,
  },
  description: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Product', productSchema);
