const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getHolidays,
  addHoliday,
  deleteHoliday,
} = require('../controllers/adminController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// All routes in this file are protected and require admin access

// User Management
router.get('/users', protect, isAdmin, getAllUsers);

// Holiday Management
router.get('/holidays', protect, isAdmin, getHolidays);
router.post('/holidays', protect, isAdmin, addHoliday);
router.delete('/holidays/:id', protect, isAdmin, deleteHoliday);

module.exports = router;
