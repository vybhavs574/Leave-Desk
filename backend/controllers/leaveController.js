const Leave = require('../models/Leave');
const User = require('../models/User'); // Import User model

// applyLeave function remains the same...
const applyLeave = async (req, res) => {
  const { leaveType, startDate, endDate, reason } = req.body;
  try {
    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }
    const newLeave = new Leave({
      user: req.user.id,
      leaveType,
      startDate,
      endDate,
      reason,
    });
    const savedLeave = await newLeave.save();
    res.status(201).json(savedLeave);
  } catch (error) {
    console.error('Error applying for leave:', error);
    res.status(500).json({ message: 'Server error while applying for leave.' });
  }
};

// getLeaveHistory function remains the same...
const getLeaveHistory = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    console.error('Error fetching leave history:', error);
    res.status(500).json({ message: 'Server error while fetching leave history.' });
  }
};

// --- NEW FUNCTION TO GET LEAVE BALANCES ---
// @desc    Get leave balances for the logged-in user
// @route   GET /api/leaves/balances
// @access  Private
const getLeaveBalances = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user.leaveBalances);
    } catch (error) {
        console.error('Error fetching leave balances:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
  applyLeave,
  getLeaveHistory,
  getLeaveBalances, // Export the new function
};
