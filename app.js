const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Basic GET route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Basic POST route
app.post('/data', (req, res) => {
  res.json({ received: req.body });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
