// Validation rules for different entities

exports.userValidationRules = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
  },
  email: {
    required: true,
    pattern: /^\S+@\S+\.\S+$/,
  },
  phone: {
    required: true,
    pattern: /^[0-9]{10}$/,
  },
  password: {
    required: true,
    minLength: 6,
  },
};

exports.productValidationRules = {
  name: {
    required: true,
    minLength: 3,
    maxLength: 100,
  },
  price: {
    required: true,
    min: 0,
  },
  category: {
    required: true,
    allowed: ['Mobiles', 'Laptops', 'Fashion', 'Home', 'Watches', 'Audio', 'Cameras', 'Gaming'],
  },
};

// Sanitize user object (remove sensitive data)
exports.sanitizeUser = (user) => {
  const { password, __v, ...sanitized } = user.toObject ? user.toObject() : user;
  return sanitized;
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
    description: product.description,
  };
};
