const Product = require('../models/Product');
const catchAsync = require('../utils/catchAsync');
const {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} = require('../services/cloudinaryService');

// Obtener todos los productos
exports.getAllProducts = catchAsync(async (req, res) => {
  const products = await Product.find();
  res.status(200).json({
    status: 'success',
    results: products.length,
    data: { products },
  });
});

// Crear un nuevo producto
exports.createProduct = catchAsync(async (req, res) => {
  const payload = { ...req.body };

  if (req.file) {
    const uploaded = await uploadBufferToCloudinary(req.file.buffer, {
      folder: 'tienda-moda/products',
      overwrite: true,
      invalidate: true,
    });
    payload.image = uploaded.secure_url;
    payload.imagePublicId = uploaded.public_id;
  }

  const newProduct = await Product.create(payload);
  res.status(201).json({
    status: 'success',
    data: { product: newProduct },
  });
});

// Obtener un producto por ID
exports.getProductById = catchAsync(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({
      status: 'fail',
      message: 'Producto no encontrado',
    });
  }
  res.status(200).json({
    status: 'success',
    data: { product },
  });
});

// Actualizar un producto (solo admin)
exports.updateProduct = catchAsync(async (req, res) => {
  const existingProduct = await Product.findById(req.params.id);
  if (!existingProduct) {
    return res.status(404).json({ status: 'fail', message: 'Producto no encontrado' });
  }

  const updates = { ...req.body };

  if (req.file) {
    if (existingProduct.imagePublicId) {
      await deleteFromCloudinary(existingProduct.imagePublicId);
    }
    const uploaded = await uploadBufferToCloudinary(req.file.buffer, {
      folder: 'tienda-moda/products',
      overwrite: true,
      invalidate: true,
    });
    updates.image = uploaded.secure_url;
    updates.imagePublicId = uploaded.public_id;
  }

  const product = await Product.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ status: 'success', data: { product } });
});

// Eliminar un producto (solo admin)
exports.deleteProduct = catchAsync(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return res.status(404).json({ status: 'fail', message: 'Producto no encontrado' });
  }

  if (product.imagePublicId) {
    await deleteFromCloudinary(product.imagePublicId);
  }

  res.status(204).send();
});
