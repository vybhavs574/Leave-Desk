const Leave = require('../models/Leave');
const User = require('../models/User'); // Import the User model

// getPendingLeaves function remains the same...
const getPendingLeaves = async (req, res) => {
  try {
    const pendingLeaves = await Leave.find({ status: 'Pending' })
      .populate('user', 'name email')
      .sort({ createdAt: 'desc' });
    res.json(pendingLeaves);
  } catch (error) {
    console.error('Error fetching pending leaves:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};


// @desc    Update the status of a leave request
// @route   PUT /api/manager/leaves/:id
// @access  Private (Manager/Admin only)
const updateLeaveStatus = async (req, res) => {
  const { status, managerComment } = req.body;

  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ message: 'Leave request not found' });
    }
    
    // --- LOGIC TO DEDUCT LEAVE BALANCE ON APPROVAL ---
    if (status === 'Approved' && leave.status === 'Pending') {
      const user = await User.findById(leave.user);
      if (!user) {
        return res.status(404).json({ message: 'User not found for this leave request.' });
      }

      // Calculate leave duration in days
      const startDate = new Date(leave.startDate);
      const endDate = new Date(leave.endDate);
      const duration = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24) + 1;

      // Deduct from the correct balance
      switch (leave.leaveType) {
        case 'Sick':
          user.leaveBalances.sick -= duration;
          break;
        case 'Casual':
          user.leaveBalances.casual -= duration;
          break;
        case 'Vacation':
          user.leaveBalances.vacation -= duration;
          break;
        // Other leave types like WFH, Comp Off might not deduct from balance
        default:
          break;
      }
      await user.save();
    }
    // --- END OF DEDUCTION LOGIC ---

    leave.status = status;
    if (managerComment) {
        leave.managerComment = managerComment;
    }

    const updatedLeave = await leave.save();
    res.json(updatedLeave);

  } catch (error) {
    console.error('Error updating leave status:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getPendingLeaves,
  updateLeaveStatus,
};
