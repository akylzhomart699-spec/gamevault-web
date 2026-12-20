const path = require('path');
const fs = require('fs/promises');
const { escapeHtml, renderPage } = require('../utils/renderPage');

const messagesFile = path.join(__dirname, '..', 'data', 'messages.json');

// Reads all saved messages; returns [] if the file is missing or empty
async function readMessages() {
  try {
    const text = await fs.readFile(messagesFile, 'utf-8');
    return text.trim() ? JSON.parse(text) : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

// GET /contact
function showForm(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
}

// POST /contact
async function submitForm(req, res) {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const message = (req.body.message || '').trim();

  // Server-side validation
  if (!name || !email || !message) {
    return res.status(400).send(renderPage('Contact', `
      <h1>400 Bad Request</h1>
      <p>All fields are required: name, email and message.</p>
      <a href="/contact" class="button">Back to the form</a>
    `));
  }

  // Add the new message to the old ones and save the file
  const messages = await readMessages();
  messages.push({
    id: messages.length + 1,
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  });
  await fs.writeFile(messagesFile, JSON.stringify(messages, null, 2));

  res.send(renderPage('Contact', `
    <h1>Thank you, ${escapeHtml(name)}!</h1>
    <p>Your message has been saved. We will reply to <b>${escapeHtml(email)}</b>.</p>
    <a href="/contact" class="button">Send another message</a>
  `));
}

module.exports = { showForm, submitForm };
