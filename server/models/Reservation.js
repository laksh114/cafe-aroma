const mongoose = require('mongoose');
const { createModel } = require('./dbWrapper');

const reservationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  time: { type: String, required: true }, // e.g. "18:30"
  guests: { type: Number, required: true },
  specialRequests: { type: String },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
  tableNumber: { type: String, default: '' },
  user: { type: String }, // Optional userId if authenticated
  createdAt: { type: Date, default: Date.now }
});

module.exports = createModel('Reservation', reservationSchema);
