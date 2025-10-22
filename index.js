const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const todos = [
  { id: 1, task: 'Sample TODO', created_at: new Date() }
];

// Define GET route
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Optional: POST route
app.post('/todos', (req, res) => {
  const id = todos.length + 1;
  const task = req.body.task || 'Untitled';
  todos.push({ id, task, created_at: new Date() });
  res.json(todos);
});

const PORT = process.env.PORT || 3007;
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`NodeJS TODO API listening on ${HOST}:${PORT}`);
});

