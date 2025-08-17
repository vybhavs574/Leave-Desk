// Import required packages
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();

// Connect to the database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// --- API Routes ---
app.get('/', (req, res) => {
  res.send('HRMS Leave Management API is running...');
});

// Mount the authentication routes
app.use('/api/auth', require('./routes/authRoutes'));
// Mount the leave management routes
app.use('/api/leaves', require('./routes/leaveRoutes'));
// Mount the manager-specific routes
app.use('/api/manager', require('./routes/managerRoutes'));
// Mount the admin-specific routes
app.use('/api/admin', require('./routes/adminRoutes')); // <-- ADD THIS LINE

// Define the port the server will listen on
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
