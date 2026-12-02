const express = require('express');
const multer = require('multer');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos de imagen'), false);
    }
  },
});

router
  .route('/')
  .get(productController.getAllProducts)
  .post(
    protect,
    restrictTo('admin'),
    upload.single('image'),
    productController.createProduct
  );

router
  .route('/:id')
  .get(productController.getProductById)
  .put(
    protect,
    restrictTo('admin'),
    upload.single('image'),
    productController.updateProduct
  )
  .delete(protect, restrictTo('admin'), productController.deleteProduct);

module.exports = router;
