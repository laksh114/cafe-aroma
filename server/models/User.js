const mongoose = require('mongoose');
const { createModel } = require('./dbWrapper');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  favorites: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = createModel('User', userSchema);
