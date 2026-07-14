const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const {
  createReservation,
  getUserReservations,
  getAllReservations,
  updateReservationStatus
} = require('../controllers/reservationController');
const { auth, isAdmin } = require('../middleware/auth');

const optionalAuth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'cafearomasecretkey');
      req.user = decoded;
    }
  } catch (error) {
    // Ignore invalid tokens for guests
  }
  next();
};

router.post('/', optionalAuth, createReservation);
router.get('/my-reservations', auth, getUserReservations);
router.get('/admin/all', auth, isAdmin, getAllReservations);
router.put('/admin/status/:id', auth, isAdmin, updateReservationStatus);

module.exports = router;
