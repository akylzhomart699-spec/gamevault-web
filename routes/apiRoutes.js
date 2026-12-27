const express = require('express');
const validateId = require('../middleware/validateId');
const gameController = require('../controllers/gameController');
const genreController = require('../controllers/genreController');
const infoController = require('../controllers/infoController');
const externalController = require('../controllers/externalController');

const router = express.Router();

// Parses JSON request bodies into req.body
router.use(express.json());

router.get('/games', gameController.getAll);
router.get('/games/:id', validateId, gameController.getOne);
router.post('/games', gameController.create);
router.put('/games/:id', validateId, gameController.update);
router.delete('/games/:id', validateId, gameController.remove);

router.get('/genres', genreController.getAll);
router.get('/info', infoController.getInfo);
router.get('/external', externalController.getFreeGames);

// Unknown /api/... routes return JSON, not the HTML page
router.use((req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

// API errors, for example broken JSON in the request body
router.use((err, req, res, next) => {
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: 'Invalid request' });
  }
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

module.exports = router;
