const Gallery = require('../models/Gallery');

const getGalleryItems = async (req, res) => {
  try {
    const items = await Gallery.find({}).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching gallery items.', error: error.message });
  }
};

const createGalleryItem = async (req, res) => {
  try {
    const { title, category, url, desc } = req.body;
    if (!title || !category || !url) {
      return res.status(400).json({ message: 'Title, Category and Image URL/File are required.' });
    }

    const newItem = await Gallery.create({
      title,
      category,
      url,
      desc
    });
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating gallery item.', error: error.message });
  }
};

module.exports = {
  getGalleryItems,
  createGalleryItem
};
