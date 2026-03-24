const express = require('express');
const router = express.Router();
const {
  addItemController,
  getItemsController,
  getNearExpiryController,
  deleteItemController
} = require('../controllers/inventoryController');
const { authMiddleware } = require('../services/authService');

router.post('/add-item', authMiddleware, addItemController);
router.get('/items', authMiddleware, getItemsController);
router.get('/near-expiry', authMiddleware, getNearExpiryController);
router.delete('/item/:id', authMiddleware, deleteItemController);

module.exports = router;

