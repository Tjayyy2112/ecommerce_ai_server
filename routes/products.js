const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const productController = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

// Validation rules for product creation
const createProductValidation = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('category').isIn(['Mobiles', 'Laptops', 'Fashion', 'Home', 'Watches', 'Audio', 'Cameras', 'Gaming'])
    .withMessage('Invalid category'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('originalPrice').isFloat({ min: 0 }).withMessage('Original price must be a positive number'),
  body('rating').isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5'),
  body('image').isURL().withMessage('Please provide a valid image URL'),
];

// Public routes
router.get('/', productController.getAllProducts);
router.get('/search', productController.searchProducts);
router.get('/category/:category', productController.getProductsByCategory);
router.get('/:id', productController.getProductById);

// Protected routes (Admin only)
router.post('/', protect, authorize('admin'), createProductValidation, validate, productController.createProduct);
router.put('/:id', protect, authorize('admin'), productController.updateProduct);
router.delete('/:id', protect, authorize('admin'), productController.deleteProduct);

module.exports = router;
