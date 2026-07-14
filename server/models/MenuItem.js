const mongoose = require('mongoose');
const { createModel } = require('./dbWrapper');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Coffee', 'Tea', 'Cold Beverages', 'Shakes', 'Sandwiches', 'Burgers', 'Pizza', 'Pasta', 'Desserts', 'Cakes']
  },
  image: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  rating: { type: Number, default: 5 },
  reviewsCount: { type: Number, default: 0 }
});

module.exports = createModel('MenuItem', menuItemSchema);
