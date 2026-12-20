// Replaces < > & " ' so user input is shown as text, not run as HTML
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Builds a full page with the same header, navigation and footer as the HTML views
function renderPage(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GameVault — ${title}</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header class="header">
    <a href="/" class="logo">Game<span>Vault</span></a>
    <nav class="nav">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>

  <main class="container">
    ${content}
  </main>

  <footer class="footer">© 2026 GameVault</footer>
</body>
</html>`;
}

module.exports = { escapeHtml, renderPage };
