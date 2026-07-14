const mongoose = require('mongoose');
const { createModel } = require('./dbWrapper');

const orderSchema = new mongoose.Schema({
  user: { type: String, required: true }, // userId string
  items: [{
    menuItem: { type: String, required: true }, // menuItemId string
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }
  }],
  totalAmount: { type: Number, required: true },
  discountAmount: { type: Number, default: 0 },
  finalAmount: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['New Order', 'Accepted', 'Preparing', 'Ready for Pickup', 'Out for Delivery', 'Completed', 'Cancelled'], 
    default: 'New Order' 
  },
  paymentMethod: { type: String, enum: ['COD', 'Razorpay'], required: true },
  paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
  paymentId: { type: String },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = createModel('Order', orderSchema);
