const User = require('../models/User');
const Holiday = require('../models/Holiday');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ name: 1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all holidays
// @route   GET /api/admin/holidays
// @access  Private (Admin only)
const getHolidays = async (req, res) => {
  try {
    const holidays = await Holiday.find({}).sort({ date: 1 });
    res.json(holidays);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Add a new holiday
// @route   POST /api/admin/holidays
// @access  Private (Admin only)
const addHoliday = async (req, res) => {
  const { name, date } = req.body;
  if (!name || !date) {
    return res.status(400).json({ message: 'Please provide name and date' });
  }
  try {
    const holiday = await Holiday.create({ name, date });
    res.status(201).json(holiday);
  } catch (error) {
    if (error.code === 11000) { // Handle duplicate date error
        return res.status(400).json({ message: 'A holiday on this date already exists.' });
    }
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a holiday
// @route   DELETE /api/admin/holidays/:id
// @access  Private (Admin only)
const deleteHoliday = async (req, res) => {
  try {
    const holiday = await Holiday.findById(req.params.id);
    if (!holiday) {
      return res.status(404).json({ message: 'Holiday not found' });
    }
    await holiday.deleteOne();
    res.json({ message: 'Holiday removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getAllUsers,
  getHolidays,
  addHoliday,
  deleteHoliday,
};
