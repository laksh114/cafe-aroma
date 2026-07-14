const express = require('express');
const router = express.Router();
const {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
} = require('../controllers/menuController');
const { auth, isAdmin } = require('../middleware/auth');

router.get('/', getMenuItems);
router.get('/:id', getMenuItemById);
router.post('/', auth, isAdmin, createMenuItem);
router.put('/:id', auth, isAdmin, updateMenuItem);
router.delete('/:id', auth, isAdmin, deleteMenuItem);

module.exports = router;
