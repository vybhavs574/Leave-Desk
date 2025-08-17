const express = require('express');
const router = express.Router();
const { applyLeave, getLeaveHistory, getLeaveBalances } = require('../controllers/leaveController');
const { protect } = require('../middleware/authMiddleware');

router.post('/apply', protect, applyLeave);
router.get('/history', protect, getLeaveHistory);

// --- NEW ROUTE FOR BALANCES ---
router.get('/balances', protect, getLeaveBalances);

module.exports = router;
