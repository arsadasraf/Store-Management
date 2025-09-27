const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @desc Create a new product
// @route POST /api/products
// @access Private (admin/manager)
const createProduct = asyncHandler(async (req, res) => {
  const { name, sku, description, price, quantity, supplier, image } = req.body;

  if (!name || !sku) {
    res.status(400);
    throw new Error('Name and SKU are required');
  }

  const existing = await Product.findOne({ sku });
  if (existing) {
    res.status(400);
    throw new Error('Product with this SKU already exists');
  }

  const product = await Product.create({
    name,
    sku,
    description,
    price: price || 0,
    quantity: quantity || 0,
    supplier,
    image,
    createdBy: req.user._id
  });

  res.status(201).json(product);
});

// @desc Get list of products (with simple pagination)
// @route GET /api/products
// @access Public
const getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 25;
  const skip = (page - 1) * limit;

  const [products, count] = await Promise.all([
    Product.find().populate('supplier', 'name').skip(skip).limit(limit).sort({ createdAt: -1 }),
    Product.countDocuments()
  ]);

  res.json({
    products,
    page,
    pages: Math.ceil(count / limit),
    total: count
  });
});

// @desc Get product by id
// @route GET /api/products/:id
// @access Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('supplier', 'name contactNumber');
  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc Update product
// @route PUT /api/products/:id
// @access Private (admin/manager)
const updateProduct = asyncHandler(async (req, res) => {
  const { name, sku, description, price, quantity, supplier, image } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // update fields if provided
  product.name = name || product.name;
  product.sku = sku || product.sku;
  product.description = description || product.description;
  product.price = typeof price !== 'undefined' ? price : product.price;
  product.quantity = typeof quantity !== 'undefined' ? quantity : product.quantity;
  product.supplier = supplier || product.supplier;
  product.image = image || product.image;

  const updated = await product.save();
  res.json(updated);
});

// @desc Delete product
// @route DELETE /api/products/:id
// @access Private (admin)
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await product.remove();
  res.json({ message: 'Product removed' });
});

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};
