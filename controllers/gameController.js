const { pool } = require('../db');

const MAX_INT = 2147483647; // the largest value of the PostgreSQL INTEGER type

// NUMERIC comes from pg as a string, so rating is converted to a number with ::float
const SELECT_GAMES = `
  SELECT games.id, games.title, games.description, games.release_year,
         games.rating::float AS rating, games.genre_id, genres.name AS genre
  FROM games
  JOIN genres ON genres.id = games.genre_id`;

// Checks the JSON body. Returns { error } or { game }
function validateGame(body) {
  const { title, description = '', release_year, rating = null, genre_id } = body || {};

  if (title === undefined || release_year === undefined || genre_id === undefined) {
    return { error: 'Missing required fields: title, release_year, genre_id' };
  }
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 100) {
    return { error: 'title must be a string from 1 to 100 characters' };
  }
  if (typeof description !== 'string') {
    return { error: 'description must be a string' };
  }
  if (!Number.isInteger(release_year) || release_year < 1950 || release_year > 2100) {
    return { error: 'release_year must be a whole number from 1950 to 2100' };
  }
  if (rating !== null && (typeof rating !== 'number' || rating < 0 || rating > 5)) {
    return { error: 'rating must be a number from 0 to 5' };
  }
  if (!Number.isInteger(genre_id) || genre_id < 1 || genre_id > MAX_INT) {
    return { error: 'genre_id must be a positive whole number' };
  }

  return { game: { title: title.trim(), description: description.trim(), release_year, rating, genre_id } };
}

// 23503 is the PostgreSQL code for a foreign key error: there is no such genre
function handleDbError(err, res) {
  if (err.code === '23503') {
    return res.status(400).json({ error: 'Genre with this genre_id does not exist' });
  }
  console.error(err);
  res.status(500).json({ error: 'Database error' });
}

async function findGame(id) {
  const result = await pool.query(`${SELECT_GAMES} WHERE games.id = $1`, [id]);
  return result.rows[0];
}

// GET /api/games
async function getAll(req, res) {
  try {
    const result = await pool.query(`${SELECT_GAMES} ORDER BY games.id`);
    res.json(result.rows);
  } catch (err) {
    handleDbError(err, res);
  }
}

// GET /api/games/:id
async function getOne(req, res) {
  try {
    const game = await findGame(req.params.id);
    if (!game) return res.status(404).json({ error: 'Game not found' });
    res.json(game);
  } catch (err) {
    handleDbError(err, res);
  }
}

// POST /api/games
async function create(req, res) {
  const { error, game } = validateGame(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const result = await pool.query(
      `INSERT INTO games (title, description, release_year, rating, genre_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [game.title, game.description, game.release_year, game.rating, game.genre_id]
    );
    res.status(201).json(await findGame(result.rows[0].id));
  } catch (err) {
    handleDbError(err, res);
  }
}

// PUT /api/games/:id
async function update(req, res) {
  const { error, game } = validateGame(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const result = await pool.query(
      `UPDATE games
       SET title = $1, description = $2, release_year = $3, rating = $4, genre_id = $5
       WHERE id = $6`,
      [game.title, game.description, game.release_year, game.rating, game.genre_id, req.params.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Game not found' });
    res.json(await findGame(req.params.id));
  } catch (err) {
    handleDbError(err, res);
  }
}

// DELETE /api/games/:id
async function remove(req, res) {
  try {
    const result = await pool.query('DELETE FROM games WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Game not found' });
    res.json({ message: 'Game deleted' });
  } catch (err) {
    handleDbError(err, res);
  }
}

module.exports = { getAll, getOne, create, update, remove };
