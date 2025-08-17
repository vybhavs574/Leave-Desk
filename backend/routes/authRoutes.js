// Import Express to create a router
const express = require('express');
const router = express.Router();

// Import controller functions for handling authentication logic
const { registerUser, loginUser } = require('../controllers/authController');

// Define the route for user registration
// When a POST request is made to /api/auth/register, the registerUser function will be called
router.post('/register', registerUser);

// Define the route for user login
// When a POST request is made to /api/auth/login, the loginUser function will be called
router.post('/login', loginUser);

// Export the router to be used in the main server file
module.exports = router;
