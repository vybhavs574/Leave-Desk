const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email',
    ],
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
  },
  role: {
    type: String,
    enum: ['Employee', 'Manager', 'Admin'],
    default: 'Employee',
  },
  // --- NEW FIELDS FOR LEAVE BALANCES ---
  leaveBalances: {
    sick: { type: Number, default: 12 },
    casual: { type: Number, default: 12 },
    vacation: { type: Number, default: 15 },
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('User', userSchema);
