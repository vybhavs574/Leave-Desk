const express = require('express');
const router = express.Router();
const { getPendingLeaves, updateLeaveStatus } = require('../controllers/managerController');
const { protect, isManager } = require('../middleware/authMiddleware');

// All routes in this file are protected and require manager access

// Route to get all pending leave requests
// GET /api/manager/pending-leaves
router.get('/pending-leaves', protect, isManager, getPendingLeaves);

// Route to approve or reject a leave request
// PUT /api/manager/leaves/:id  (where :id is the leave request ID)
router.put('/leaves/:id', protect, isManager, updateLeaveStatus);

module.exports = router;
