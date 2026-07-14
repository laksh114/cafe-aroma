const express = require('express');
const router = express.Router();
const { getGalleryItems, createGalleryItem } = require('../controllers/galleryController');
const { auth, isAdmin } = require('../middleware/auth');

router.get('/', getGalleryItems);
router.post('/', auth, isAdmin, createGalleryItem);

module.exports = router;
