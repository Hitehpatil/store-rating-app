// backend/controllers/userController.js
const storeModel = require('../models/storeModel');
const ratingModel = require('../models/ratingModel');
const userModel = require('../models/userModel');
const { validationResult } = require('express-validator');

const getStoresForUser = async (req, res) => {
  try {
    const stores = await storeModel.findAllStoresForUser(req.query, req.user.id);
    res.json(stores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const submitRating = async (req, res) => {
  const { storeId, rating } = req.body;
  const userId = req.user.id;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5' });
  }

  try {
    const existingRating = await ratingModel.findRating(userId, storeId);
    if (existingRating) {
      const updatedRating = await ratingModel.updateRating(existingRating.id, rating);
      res.json({ message: 'Rating updated successfully', rating: updatedRating });
    } else {
      const newRating = await ratingModel.createRating(userId, storeId, rating);
      res.status(201).json({ message: 'Rating submitted successfully', rating: newRating });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updatePassword = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { password } = req.body;
    const userId = req.user.id;
    await userModel.updateUserPassword(userId, password);
    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getStoresForUser,
  submitRating,
  updatePassword,
};