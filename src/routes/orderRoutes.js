const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

router.use(protect);
router.route('/').post(orderController.createOrder).get(orderController.getMyOrders);
router.get('/admin/all', restrictTo('admin'), orderController.getAllOrders);
router.patch('/:id/status', restrictTo('admin'), orderController.updateOrderStatus);
router.get('/:id', orderController.getOrderById);

module.exports = router;