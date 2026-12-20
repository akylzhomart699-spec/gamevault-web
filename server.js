const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const routes = {
  '/': { file: path.join(__dirname, 'views', 'index.html'), type: 'text/html; charset=utf-8' },
  '/about': { file: path.join(__dirname, 'views', 'about.html'), type: 'text/html; charset=utf-8' },
  '/contact': { file: path.join(__dirname, 'views', 'contact.html'), type: 'text/html; charset=utf-8' },
  '/style.css': { file: path.join(__dirname, 'public', 'style.css'), type: 'text/css; charset=utf-8' },
};

function sendFile(res, filePath, contentType, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error(`Cannot read ${filePath}:`, err.message);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 Internal Server Error');
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': contentType });
    res.end(data);////
  });
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET' });
    res.end('405 Method Not Allowed');
    return;
  }

  const url = req.url.split('?')[0];
  const route = routes[url];

  if (route) {
    sendFile(res, route.file, route.type);
  } else {
    sendFile(res, path.join(__dirname, 'views', '404.html'), 'text/html; charset=utf-8', 404);
  }
});

server.listen(PORT, () => {
  console.log(`GameVault is running at http://localhost:${PORT}`);
});
