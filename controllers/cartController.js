const User = require('../models/User');
const Product = require('../models/Product');
const { asyncHandler, calculateDiscount } = require('../utils/helpers');

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
exports.getCart = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).populate('cart.product');

  // Calculate totals
  let totalAmount = 0;
  const cartItems = user.cart.map(item => {
    const product = item.product;
    const price = product ? product.price : 0;
    totalAmount += price * item.quantity;
    
    return {
      product: product || null,
      quantity: item.quantity,
      price,
      subtotal: price * item.quantity,
    };
  });

  res.status(200).json({
    success: true,
    data: {
      items: cartItems,
      totalAmount,
      itemCount: user.cart.length,
    },
  });
});

// @desc    Add item to cart
// @route   POST /api/cart/:productId
// @access  Private
exports.addToCart = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { quantity = 1 } = req.body;

  // Check if product exists
  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  const user = await User.findById(req.user.id);

  // Check if item already in cart
  const existingItemIndex = user.cart.findIndex(
    item => item.product.toString() === productId
  );

  if (existingItemIndex > -1) {
    // Update quantity
    user.cart[existingItemIndex].quantity += quantity;
  } else {
    // Add new item
    user.cart.push({ product: productId, quantity });
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Product added to cart',
    data: {
      cartItemCount: user.cart.length,
    },
  });
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/:productId
// @access  Private
exports.updateCartItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;

  const user = await User.findById(req.user.id);

  const existingItemIndex = user.cart.findIndex(
    item => item.product.toString() === productId
  );

  if (existingItemIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Cart item not found',
    });
  }

  if (quantity <= 0) {
    // Remove item
    user.cart.splice(existingItemIndex, 1);
  } else {
    user.cart[existingItemIndex].quantity = quantity;
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Cart updated successfully',
  });
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
exports.removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const user = await User.findById(req.user.id);

  user.cart = user.cart.filter(
    item => item.product.toString() !== productId
  );

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Item removed from cart',
  });
});

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { cart: [] },
    { new: true }
  );

  res.status(200).json({
    success: true,
    message: 'Cart cleared successfully',
  });
});

// @desc    Apply coupon and calculate final amount
// @route   POST /api/cart/apply-coupon
// @access  Private
exports.applyCoupon = asyncHandler(async (req, res) => {
  const { couponCode } = req.body;

  const user = await User.findById(req.user.id).populate('cart.product');

  // Calculate total
  let totalAmount = 0;
  user.cart.forEach(item => {
    if (item.product) {
      totalAmount += item.product.price * item.quantity;
    }
  });

  // Apply discount
  const result = calculateDiscount(totalAmount, couponCode);

  if (result.invalidCoupon) {
    return res.status(400).json({
      success: false,
      message: 'Invalid coupon code',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Coupon applied successfully',
    data: result,
  });
});
