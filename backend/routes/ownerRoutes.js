// backend/routes/ownerRoutes.js
const express = require('express');
const router = express.Router();
// This import line is now corrected to include updateStoreDetails
const { getDashboardData, updateStoreDetails } = require('../controllers/ownerController');
const { protect, isStoreOwner } = require('../middleware/authMiddleware');

// All routes in this file are for authenticated store owners
router.use(protect);
router.use(isStoreOwner);

// Route to get dashboard data
router.get('/dashboard', getDashboardData);

// Route to update store details
router.put('/store', updateStoreDetails);

module.exports = router;