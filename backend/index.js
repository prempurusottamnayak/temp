const express = require('express');
const http = require('http');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' }});

app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;

// Simple in-memory store for demo purpose
const products = [];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/products', (req, res) => {
  const { batchId, name, origin, timestamp, status, metadata } = req.body;
  const product = {
    id: products.length + 1,
    batchId,
    name,
    origin,
    timestamp: timestamp || Date.now(),
    status: status || 'CREATED',
    metadata: metadata || {}
  };
  products.push(product);

  // Emit real-time update
  io.emit('product_added', product);

  res.json({ success: true, product });
});

// Simple event that simulates blockchain-verified update
app.post('/api/products/:id/update', (req, res) => {
  const id = parseInt(req.params.id);
  const p = products.find(x => x.id === id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  p.status = req.body.status || p.status;
  p.metadata = { ...p.metadata, ...req.body.metadata };

  io.emit('product_updated', p);
  res.json({ success: true, product: p });
});

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('Client connected', socket.id);
  socket.on('disconnect', () => console.log('Disconnected', socket.id));
});

server.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
