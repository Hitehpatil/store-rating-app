// backend/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./config/db'); // This will initialize the pool

// Load env vars
dotenv.config();

const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Body parser for JSON format

// A simple test route
app.get('/', (req, res) => {
  res.send('Store Rating API is running...');
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/admin', require('./routes/adminRoutes')); // <-- ADD THIS LINE

// const PORT = process.env.PORT || 5000;
// We will add our main API routes here later
// Example: app.use('/api/auth', require('./routes/authRoutes'));


// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// ... (existing code)
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/admin', require('./routes/adminRoutes'));
// app.use('/api/users', require('./routes/userRoutes')); // <-- ADD THIS LINE

// Define API routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/owner', require('./routes/ownerRoutes')); // <-- ADD THIS LINE
// A simple test route
app.get('/', (req, res) => {
  res.send('Store Rating API is running...');
});

// Define API routes
app.use('/api/auth', require('./routes/authRoutes')); // <-- ADD THIS LINE

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));