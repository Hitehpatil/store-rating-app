// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const { userRegistrationRules, validate } = require('../middleware/validationMiddleware');

// @route   POST api/auth/register
// @desc    Register a user
// @access  Public
router.post('/register', userRegistrationRules(), validate, registerUser);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', loginUser);

module.exports = router;