// backend/controllers/ownerController.js
const storeModel = require('../models/storeModel');
const ratingModel = require('../models/ratingModel');

// @desc    Get dashboard data for a store owner
// @route   GET /api/owner/dashboard
const getDashboardData = async (req, res) => {
  try {
    const ownerId = req.user.id;

    // 1. Find the store owned by this user
    const store = await storeModel.findStoreByOwnerId(ownerId);
    if (!store) {
      return res.status(404).json({ message: 'No store found for this owner.' });
    }

    // 2. Get all ratings for that store
    const ratings = await ratingModel.findRatingsByStoreId(store.id);

    // 3. Calculate average rating
    const totalRating = ratings.reduce((acc, item) => acc + item.rating, 0);
    const averageRating = ratings.length > 0 ? totalRating / ratings.length : 0;

    res.json({
      storeDetails: store,
      averageRating: averageRating.toFixed(2), // Format to 2 decimal places
      ratings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};


const updateStoreDetails = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const { name, email, address } = req.body;

    // First, find the store owned by this user to get its ID
    const store = await storeModel.findStoreByOwnerId(ownerId);
    if (!store) {
      return res.status(404).json({ message: 'No store found for this owner.' });
    }

    // Now, update the store with the found ID
    const updatedStore = await storeModel.updateStore(store.id, { name, email, address });

    res.json({ message: 'Store details updated successfully', store: updatedStore });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
module.exports = {
  getDashboardData,
  updateStoreDetails, 
};