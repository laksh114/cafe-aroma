const MenuItem = require('../models/MenuItem');

const getMenuItems = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    let items = await MenuItem.find(query);

    if (search) {
      const regex = new RegExp(search, 'i');
      items = items.filter(item => 
        regex.test(item.name) || regex.test(item.description)
      );
    }

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching menu items.', error: error.message });
  }
};

const getMenuItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching menu item.', error: error.message });
  }
};

const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, image, isAvailable } = req.body;
    
    if (!name || !description || !price || !category || !image) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    const newItem = await MenuItem.create({
      name,
      description,
      price: Number(price),
      category,
      image,
      isAvailable: isAvailable !== undefined ? isAvailable : true,
      rating: 5,
      reviewsCount: 0
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating menu item.', error: error.message });
  }
};

const updateMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, image, isAvailable } = req.body;
    
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }

    const updated = await MenuItem.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price: price ? Number(price) : item.price,
        category,
        image,
        isAvailable: isAvailable !== undefined ? isAvailable : item.isAvailable
      },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Server error updating menu item.', error: error.message });
  }
};

const deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }

    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Menu item deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error deleting menu item.', error: error.message });
  }
};

module.exports = {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
};
