// backend/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getStoresForUser, submitRating, updatePassword } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

// All routes in this file are for authenticated users
router.use(protect);

// Route to get a list of stores (with user's own rating)
router.get('/stores', getStoresForUser);

// Route to submit or update a rating
router.post('/ratings', submitRating);

// Route to update password
router.post(
  '/update-password',
  protect, // Ensure user is logged in
  [
    body('password')
      .isLength({ min: 8, max: 16 })
      .withMessage('Password must be between 8 and 16 characters')
      .matches(/^(?=.*[A-Z])(?=.*[!@#$&*]).*$/)
      .withMessage('Password must contain at least one uppercase letter and one special character'),
  ],
  updatePassword
);

module.exports = router;