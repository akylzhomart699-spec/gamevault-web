const fs = require('fs/promises');
const path = require('path');
const { Pool } = require('pg');

// One connection pool for the whole app
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Without this handler a lost idle connection would crash the server
pool.on('error', (err) => {
  console.error('Database connection error:', err.message);
});

// Creates the tables (schema.sql) and adds starting data (seed.sql)
async function initDb() {
  const schema = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf-8');
  const seed = await fs.readFile(path.join(__dirname, 'seed.sql'), 'utf-8');
  await pool.query(schema);
  await pool.query(seed);
}

module.exports = { pool, initDb };
