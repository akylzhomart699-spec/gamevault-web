require('dotenv').config({ quiet: true });

const express = require('express');
const path = require('path');

const { initDb } = require('./db');
const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', pageRoutes);
app.use('/contact', contactRoutes);
app.use('/api', apiRoutes);

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

// 500 for unexpected errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('500 Internal Server Error');
});

// Create the tables, then start the server.
// If the database is off, the pages still work and database API routes return 500.
async function start() {
  try {
    await initDb();
    console.log('Database is ready');
  } catch (err) {
    console.error('Database is not available. Check DATABASE_URL in .env:', err.message || err.code);
  }

  app.listen(PORT, () => {
    console.log(`GameVault is running at http://localhost:${PORT}`);
  });
}

start();
