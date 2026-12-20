const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', pageRoutes);
app.use('/contact', contactRoutes);

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

// 500 for unexpected errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('500 Internal Server Error');
});

app.listen(PORT, () => {
  console.log(`GameVault is running at http://localhost:${PORT}`);
});
