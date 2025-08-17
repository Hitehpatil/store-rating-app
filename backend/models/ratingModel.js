// backend/models/ratingModel.js
const pool = require('../config/db');

const findRating = async (userId, storeId) => {
  const [rows] = await pool.query(
    'SELECT * FROM ratings WHERE userId = ? AND storeId = ?',
    [userId, storeId]
  );
  return rows[0];
};

const createRating = async (userId, storeId, rating) => {
  const sql = 'INSERT INTO ratings (userId, storeId, rating) VALUES (?, ?, ?)';
  const [result] = await pool.query(sql, [userId, storeId, rating]);
  return { id: result.insertId, userId, storeId, rating };
};

const updateRating = async (ratingId, newRating) => {
  const sql = 'UPDATE ratings SET rating = ? WHERE id = ?';
  await pool.query(sql, [newRating, ratingId]);
  return { id: ratingId, rating: newRating };
};

const findRatingsByStoreId = async (storeId) => {
  const sql = `
    SELECT r.rating, r.createdAt, u.name as userName, u.email as userEmail
    FROM ratings r
    JOIN users u ON r.userId = u.id
    WHERE r.storeId = ?
    ORDER BY r.createdAt DESC
  `;
  const [rows] = await pool.query(sql, [storeId]);
  return rows;
};

module.exports = {
  findRating,
  createRating,
  updateRating,
  findRatingsByStoreId, // <-- Add this export
};