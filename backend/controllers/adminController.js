// backend/controllers/adminController.js
const userModel = require('../models/userModel');
const storeModel = require('../models/storeModel');

// @desc    Admin creates a new user
// @route   POST /api/admin/users
const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    // Basic validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'Please provide name, email, password, and role' });
    }

    const userExists = await userModel.findUserByEmail(email);
    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const newUser = await userModel.createUser({ name, email, password, address, role });
    // Don't send the password back
    delete newUser.password;

    res.status(201).json({ message: 'User created successfully', user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Admin creates a new store
// @route   POST /api/admin/stores
const createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    
    // Basic validation
    if (!name || !email || !address) {
        return res.status(400).json({ message: 'Please provide store name, email, and address' });
    }

    const newStore = await storeModel.createStore({ name, email, address, ownerId });
    res.status(201).json({ message: 'Store created successfully', store: newStore });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Admin gets all users
// @route   GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    // Filters and sorting options are in req.query
    const users = await userModel.findAllUsers(req.query);
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Admin gets all stores
// @route   GET /api/admin/stores
const getAllStores = async (req, res) => {
  try {
    const stores = await storeModel.findAllStores(req.query);
    res.json(stores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createUser,
  createStore,
  getAllUsers,
  getAllStores,
};