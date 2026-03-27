const jwt = require('jsonwebtoken');

// Generate JWT Token
exports.generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

// Verify JWT Token
exports.verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

// Coupon validation
exports.validateCoupon = (code) => {
  const validCoupons = {
    'tjay21': { discount: 30, description: '30% OFF' },
    'WELCOME50': { discount: 50, description: '50% OFF for new users' },
    'SAVE20': { discount: 20, description: '20% OFF' },
  };

  return validCoupons[code] || null;
};

// Calculate discounted price
exports.calculateDiscount = (totalAmount, couponCode) => {
  if (!couponCode) {
    return { totalAmount, discount: 0, finalAmount: totalAmount };
  }

  const coupon = this.validateCoupon(couponCode);
  if (!coupon) {
    return { totalAmount, discount: 0, finalAmount: totalAmount, invalidCoupon: true };
  }

  const discount = (totalAmount * coupon.discount) / 100;
  const finalAmount = totalAmount - discount;

  return {
    totalAmount,
    discount,
    finalAmount,
    couponDetails: coupon,
  };
};

// Async handler wrapper
exports.asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Format product response
exports.formatProduct = (product) => {
  return {
    id: product._id,
    name: product.name,
    category: product.category,
    price: product.price,
    originalPrice: product.originalPrice,
    discount: product.discount,
    rating: product.rating,
    reviews: product.reviews,
    delivery: product.delivery,
    tag: product.tag,
    image: product.image,
    stock: product.stock,
    description: product.description || '',
  };
};
