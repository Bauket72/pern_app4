const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors()); // Allows your React frontend to talk to this backend
app.use(express.json()); // Allows reading JSON data sent from React

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // Required for Supabase connections
});

// Get all messages
app.get('/messages', async (req, res) => {
  const result = await pool.query('SELECT * FROM messages ORDER BY id DESC');
  res.json(result.rows);
});

// Add a new message
app.post('/messages', async (req, res) => {
  const { text } = req.body;
  const result = await pool.query(
    'INSERT INTO messages (text) VALUES ($1) RETURNING *',
    [text]
  );
  res.json(result.rows[0]);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
