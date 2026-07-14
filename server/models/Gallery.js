const mongoose = require('mongoose');
const { createModel } = require('./dbWrapper');

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true, enum: ['Coffee', 'Food', 'Interior', 'Events'] },
  url: { type: String, required: true }, // Base64 data URL or external URL
  desc: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = createModel('Gallery', gallerySchema);
