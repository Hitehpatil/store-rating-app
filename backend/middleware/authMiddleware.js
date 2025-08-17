// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

// Middleware to protect routes
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header (e.g., "Bearer eyJhbGci...")
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to the request object (without the password)
      // We can use this user object in any protected route
      req.user = decoded.user;

      next(); // Proceed to the next middleware or route handler
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Middleware to check for Admin role
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'ADMIN') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as an admin' });
  }
};

// Middleware to check for Store Owner role
const isStoreOwner = (req, res, next) => {
    if (req.user && req.user.role === 'OWNER') {
      next();
    } else {
      res.status(403).json({ message: 'Not authorized as a store owner' });
    }
  };


module.exports = { protect, isAdmin, isStoreOwner };