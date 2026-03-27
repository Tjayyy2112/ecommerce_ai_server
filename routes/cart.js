const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const cartController = require('../controllers/cartController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

// All cart routes are protected
router.use(protect);

// Validation rules
const addToCartValidation = [
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
];

const updateCartItemValidation = [
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be at least 0'),
];

const applyCouponValidation = [
  body('couponCode').trim().notEmpty().withMessage('Coupon code is required'),
];

// Routes
router.get('/', cartController.getCart);
router.post('/:productId', addToCartValidation, validate, cartController.addToCart);
router.put('/:productId', updateCartItemValidation, validate, cartController.updateCartItem);
router.delete('/:productId', cartController.removeFromCart);
router.delete('/', cartController.clearCart);
router.post('/apply-coupon', applyCouponValidation, validate, cartController.applyCoupon);

module.exports = router;
