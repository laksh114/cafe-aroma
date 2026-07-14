const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  getAnalytics
} = require('../controllers/orderController');
const { auth, isAdmin } = require('../middleware/auth');

router.post('/', auth, createOrder);
router.get('/my-orders', auth, getUserOrders);
router.get('/admin/all', auth, isAdmin, getAllOrders);
router.put('/admin/status/:id', auth, isAdmin, updateOrderStatus);
router.get('/admin/analytics', auth, isAdmin, getAnalytics);

module.exports = router;
