const path = require('path');
const { escapeHtml, renderPage } = require('../utils/renderPage');

const viewsDir = path.join(__dirname, '..', 'views');

// GET /
function home(req, res) {
  res.sendFile(path.join(viewsDir, 'index.html'));
}

// GET /about
function about(req, res) {
  res.sendFile(path.join(viewsDir, 'about.html'));
}

// GET /search?q=...
function search(req, res) {
  const q = (req.query.q || '').trim();

  if (!q) {
    return res.status(400).send(renderPage('Search', `
      <h1>400 Bad Request</h1>
      <p>The query parameter <b>q</b> is required, for example <a href="/search?q=minecraft">/search?q=minecraft</a>.</p>
    `));
  }

  res.send(renderPage('Search', `
    <h1>Search results</h1>
    <p>You searched for: <b>${escapeHtml(q)}</b></p>
  `));
}

// GET /item/:id
function item(req, res) {
  const id = req.params.id;

  res.send(renderPage(`Item ${escapeHtml(id)}`, `
    <h1>Game #${escapeHtml(id)}</h1>
    <p>Route parameter id = <b>${escapeHtml(id)}</b></p>
    <a href="/" class="button">Back to Home</a>
  `));
}

module.exports = { home, about, search, item };
