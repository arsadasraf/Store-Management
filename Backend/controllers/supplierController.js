const asyncHandler = require('express-async-handler');
const Supplier = require('../models/Supplier');

// create supplier
const createSupplier = asyncHandler(async (req, res) => {
  const { name, contactNumber, email, address } = req.body;
  if (!name) {
    res.status(400);
    throw new Error('Name is required');
  }
  const supplier = await Supplier.create({
    name,
    contactNumber,
    email,
    address,
    createdBy: req.user._id
  });
  res.status(201).json(supplier);
});

// get suppliers
const getSuppliers = asyncHandler(async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: -1 });
  res.json(suppliers);
});

// update supplier
const updateSupplier = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) {
    res.status(404);
    throw new Error('Supplier not found');
  }
  const { name, contactNumber, email, address } = req.body;
  supplier.name = name || supplier.name;
  supplier.contactNumber = contactNumber || supplier.contactNumber;
  supplier.email = email || supplier.email;
  supplier.address = address || supplier.address;
  const updated = await supplier.save();
  res.json(updated);
});

// delete supplier
const deleteSupplier = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) {
    res.status(404);
    throw new Error('Supplier not found');
  }
  await supplier.remove();
  res.json({ message: 'Supplier removed' });
});

module.exports = {
  createSupplier,
  getSuppliers,
  updateSupplier,
  deleteSupplier
};
