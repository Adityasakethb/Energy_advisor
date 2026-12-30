const http = require('http');
const fs = require('fs');
const path = require('path');
const { calculateTotal } = require('./src/total.js');

const PORT = process.env.PORT || 4100;

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    const indexPath = path.join(__dirname, 'public', 'index.html');
    fs.readFile(indexPath, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  if (req.method === 'GET' && req.url === '/api/version') {
    const versionPath = path.join(__dirname, 'VERSION');
    fs.readFile(versionPath, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'version_unavailable' }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ version: data.trim() }));
    });
    return;
  }

  if (req.method === 'POST' && req.url === '/api/order') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      let parsed;
      try {
        parsed = JSON.parse(body);
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'invalid_request' }));
        return;
      }

      const { items, discountPercent } = parsed || {};
      if (!items || !Array.isArray(items) || typeof discountPercent !== 'number') {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'invalid_request' }));
        return;
      }

      const result = calculateTotal(items, discountPercent);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        subtotal: result.subtotal,
        discount: result.discount,
        total: result.total
      }));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

server.listen(PORT, () => console.log('order-demo listening on ' + PORT));

module.exports = server;
