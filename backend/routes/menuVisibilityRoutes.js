const express = require('express');

const router = express.Router();

const {
  getMenuVisibility,
  updateMenuVisibility
} = require('../controllers/menuVisibilityController');

const verifyAdminPin = require('../middleware/adminAuth');

// Public: customer menu reads visibility
router.get('/', getMenuVisibility);

// Owner-only: change visibility
router.patch('/', verifyAdminPin, updateMenuVisibility);

module.exports = router;