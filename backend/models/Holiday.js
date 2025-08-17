const mongoose = require('mongoose');

const holidaySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a holiday name'],
  },
  date: {
    type: Date,
    required: [true, 'Please provide a date for the holiday'],
    unique: true, // Prevent duplicate dates
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Holiday', holidaySchema);
