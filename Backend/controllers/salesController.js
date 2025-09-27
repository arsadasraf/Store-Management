const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const Sale = require('../models/Sale');

// @desc Record a sale
// @route POST /api/sales
// @access Private (cashier/manager/admin)
const recordSale = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId || !quantity || quantity <= 0) {
    res.status(400);
    throw new Error('productId and positive quantity are required');
  }

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.quantity < quantity) {
    res.status(400);
    throw new Error('Insufficient product quantity in stock');
  }

  const pricePerUnit = product.price;
  const totalPrice = pricePerUnit * quantity;

  // decrement product quantity
  product.quantity = product.quantity - quantity;
  await product.save();

  // create sale record
  const sale = await Sale.create({
    product: product._id,
    quantity,
    pricePerUnit,
    totalPrice,
    soldBy: req.user._id
  });

  res.status(201).json(sale);
});

// @desc Get all sales (paginated)
// @route GET /api/sales
// @access Private (admin/manager)
const getSales = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 25;
  const skip = (page - 1) * limit;

  const [sales, count] = await Promise.all([
    Sale.find().populate('product', 'name sku').populate('soldBy', 'name email').skip(skip).limit(limit).sort({ soldAt: -1 }),
    Sale.countDocuments()
  ]);

  res.json({
    sales,
    page,
    pages: Math.ceil(count / limit),
    total: count
  });
});

module.exports = {
  recordSale,
  getSales
};
