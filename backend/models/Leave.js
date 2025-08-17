const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  // Link to the user who applied for the leave
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User', // This creates a reference to the User model
  },
  leaveType: {
    type: String,
    required: true,
    enum: ['Sick', 'Casual', 'Vacation', 'Academic', 'WFH', 'Comp Off'],
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  reason: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'],
    default: 'Pending',
  },
  // Optional field for manager's comments on rejection/approval
  managerComment: {
    type: String,
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
});

module.exports = mongoose.model('Leave', leaveSchema);
