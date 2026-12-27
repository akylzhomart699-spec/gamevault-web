const { pool } = require('../db');

// GET /api/genres
async function getAll(req, res) {
  try {
    const result = await pool.query('SELECT id, name, description FROM genres ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = { getAll };
