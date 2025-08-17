// backend/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
// Update the import to include the new functions
const { createUser, createStore, getAllUsers, getAllStores } = require('../controllers/adminController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

router.use(protect);
router.use(isAdmin);

// "Create" routes
router.post('/users', createUser);
router.post('/stores', createStore);

// "Read" routes - ADD THESE
router.get('/users', getAllUsers);
router.get('/stores', getAllStores);

module.exports = router;