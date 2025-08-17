// backend/models/storeModel.js
const pool = require('../config/db');

const createStore = async (storeDetails) => {
  const { name, email, address, ownerId } = storeDetails;
  const sql = 'INSERT INTO stores (name, email, address, ownerId) VALUES (?, ?, ?, ?)';
  const [result] = await pool.query(sql, [name, email, address, ownerId]);
  return { id: result.insertId, ...storeDetails };
};



const findAllStores = async (filters) => {
  let sql = `
    SELECT 
      s.id, s.name, s.email, s.address, 
      u.name as ownerName,
      AVG(r.rating) as averageRating
    FROM stores s
    LEFT JOIN users u ON s.ownerId = u.id
    LEFT JOIN ratings r ON s.id = r.storeId
    WHERE 1=1
  `;
  const params = [];

  // Apply filters
  if (filters.name) {
    sql += ' AND s.name LIKE ?';
    params.push(`%${filters.name}%`);
  }
  if (filters.address) {
    sql += ' AND s.address LIKE ?';
    params.push(`%${filters.address}%`);
  }

  sql += ' GROUP BY s.id, u.name'; // Also group by ownerName

  // Apply sorting
  const sortBy = filters.sortBy || 's.createdAt';
  const order = filters.order === 'DESC' ? 'DESC' : 'ASC';
  const validSortColumns = ['s.id', 's.name', 's.email', 's.address', 'averageRating'];
  const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 's.createdAt';
  
  sql += ` ORDER BY ${sortColumn} ${order}`;
  
  const [rows] = await pool.query(sql, params);
  return rows;
};

// NEW FUNCTION ADDED HERE
const findAllStoresForUser = async (filters, userId) => {
  let sql = `
    SELECT 
      s.id, s.name, s.address,
      AVG(r.rating) as averageRating,
      ur.rating as userSubmittedRating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.storeId
    LEFT JOIN ratings ur ON s.id = ur.storeId AND ur.userId = ?
    WHERE 1=1
  `;
  const params = [userId];

  // Apply filters
  if (filters.name) {
    sql += ' AND s.name LIKE ?';
    params.push(`%${filters.name}%`);
  }
  if (filters.address) {
    sql += ' AND s.address LIKE ?';
    params.push(`%${filters.address}%`);
  }

  sql += ' GROUP BY s.id, ur.rating';

  // Apply sorting
  const sortBy = filters.sortBy || 's.name';
  const order = filters.order === 'DESC' ? 'DESC' : 'ASC';
  const validSortColumns = ['s.name', 's.address', 'averageRating'];
  const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 's.name';
  
  sql += ` ORDER BY ${sortColumn} ${order}`;

  const [rows] = await pool.query(sql, params);
  return rows;
};

const findStoreByOwnerId = async (ownerId) => {
  const [rows] = await pool.query('SELECT * FROM stores WHERE ownerId = ?', [ownerId]);
  return rows[0];
};


const updateStore = async (storeId, storeDetails) => {
  const { name, email, address } = storeDetails;
  const sql = 'UPDATE stores SET name = ?, email = ?, address = ? WHERE id = ?';
  await pool.query(sql, [name, email, address, storeId]);
  return { id: storeId, ...storeDetails };
};

module.exports = {
  createStore,
  findAllStores,
  findAllStoresForUser,
  findStoreByOwnerId,
  updateStore, 
};

