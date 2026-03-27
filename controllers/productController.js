const Product = require('../models/Product');
const { asyncHandler, formatProduct } = require('../utils/helpers');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
exports.getAllProducts = asyncHandler(async (req, res) => {
  const { category, sort, limit, page = 1 } = req.query;

  // Build query
  let query = {};

  if (category) {
    query.category = category;
  }

  // Pagination
  const limitNum = parseInt(limit) || 20;
  const skip = (page - 1) * limitNum;

  // Sorting
  let sortOption = {};
  if (sort === 'price-asc') {
    sortOption = { price: 1 };
  } else if (sort === 'price-desc') {
    sortOption = { price: -1 };
  } else if (sort === 'rating') {
    sortOption = { rating: -1 };
  } else {
    sortOption = { createdAt: -1 };
  }

  const products = await Product.find(query)
    .sort(sortOption)
    .limit(limitNum)
    .skip(skip);

  const total = await Product.countDocuments(query);

  res.status(200).json({
    success: true,
    message: 'Products fetched successfully',
    data: {
      products: products.map(formatProduct),
      pagination: {
        page: parseInt(page),
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    },
  });
});

// @desc    Get product by ID
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  res.status(200).json({
    success: true,
    data: {
      product: formatProduct(product),
    },
  });
});

// @desc    Get products by category
// @route   GET /api/products/category/:category
// @access  Public
exports.getProductsByCategory = asyncHandler(async (req, res) => {
  const { category } = req.params;

  const products = await Product.find({ category });

  res.status(200).json({
    success: true,
    message: `Products in ${category} fetched successfully`,
    data: {
      products: products.map(formatProduct),
      count: products.length,
    },
  });
});

// @desc    Search products
// @route   GET /api/products/search?q=query
// @access  Public
exports.searchProducts = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a search query',
    });
  }

  const products = await Product.find({
    name: { $regex: q, $options: 'i' },
  }).limit(10);

  res.status(200).json({
    success: true,
    message: 'Search results',
    data: {
      products: products.map(formatProduct),
      count: products.length,
    },
  });
});

// @desc    Create product (Admin only)
// @route   POST /api/products
// @access  Private/Admin
exports.createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: {
      product: formatProduct(product),
    },
  });
});

// @desc    Update product (Admin only)
// @route   PUT /api/products/:id
// @access  Private/Admin
exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Product updated successfully',
    data: {
      product: formatProduct(product),
    },
  });
});

// @desc    Delete product (Admin only)
// @route   DELETE /api/products/:id
// @access  Private/Admin
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully',
  });
});
