const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  loginUser, 
  getUserProfile, 
  toggleFavorite,
  getAllCustomers,
  sendOTP,
  verifyOTP
} = require('../controllers/userController');
const { auth, isAdmin } = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/otp-send', sendOTP);
router.post('/otp-verify', verifyOTP);
router.get('/profile', auth, getUserProfile);
router.post('/favorites', auth, toggleFavorite);
router.get('/admin/customers', auth, isAdmin, getAllCustomers);

module.exports = router;
