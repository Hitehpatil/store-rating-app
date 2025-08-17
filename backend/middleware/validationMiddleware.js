// backend/middleware/validationMiddleware.js
const { body, validationResult } = require('express-validator');

const userRegistrationRules = () => {
  return [
    // Name validation
    body('name')
      .isLength({ min: 20, max: 60 })
      .withMessage('Name must be between 20 and 60 characters'),
    
    // Email validation
    body('email')
      .isEmail()
      .withMessage('Must be a valid email address'),

    // Password validation
    body('password')
      .isLength({ min: 8, max: 16 })
      .withMessage('Password must be between 8 and 16 characters')
      .matches(/^(?=.*[A-Z])(?=.*[!@#$&*]).*$/)
      .withMessage('Password must contain at least one uppercase letter and one special character'),

    // Address validation
    body('address')
      .isLength({ max: 400 })
      .withMessage('Address cannot exceed 400 characters'),
  ];
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  
  // Extract error messages
  const extractedErrors = [];
  errors.array().map(err => extractedErrors.push({ [err.param]: err.msg }));

  return res.status(422).json({
    errors: extractedErrors,
  });
};

module.exports = {
  userRegistrationRules,
  validate,
};