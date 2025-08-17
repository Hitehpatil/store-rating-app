// backend/models/userModel.js
const pool = require('../config/db');
const bcrypt = require('bcryptjs');

// Find a user by their email address
const findUserByEmail = async (email) => {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
};

// Create a new user in the database
const createUser = async (user) => {
  const { name, email, password, address, role } = user;

  // Hash the password before saving
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const sql = 'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)';
  const [result] = await pool.query(sql, [name, email, hashedPassword, address, role || 'USER']);
  
  return { id: result.insertId, name, email, address, role: role || 'USER' };
};

const updateUserPassword = async (userId, newPassword) => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(newPassword, salt);
  
  const sql = 'UPDATE users SET password = ? WHERE id = ?';
  await pool.query(sql, [hashedPassword, userId]);
};


// Find all users with filtering and sorting
const findAllUsers = async (filters) => {
  let sql = 'SELECT id, name, email, address, role FROM users WHERE 1=1';
  const params = [];

  // Apply filters
  if (filters.name) {
    sql += ' AND name LIKE ?';
    params.push(`%${filters.name}%`);
  }
  if (filters.email) {
    sql += ' AND email LIKE ?';
    params.push(`%${filters.email}%`);
  }
  if (filters.role) {
    sql += ' AND role = ?';
    params.push(filters.role);
  }

  // Apply sorting
  const sortBy = filters.sortBy || 'createdAt';
  const order = filters.order === 'DESC' ? 'DESC' : 'ASC';
  sql += ` ORDER BY ${pool.escapeId(sortBy)} ${order}`;

  const [rows] = await pool.query(sql, params);
  return rows;
};

module.exports = {
  findUserByEmail,
  createUser,
  findAllUsers,
  updateUserPassword,
};