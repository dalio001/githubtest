const express = require('express');
const path = require('path');

function createApp() {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  const todos = [];
  let nextId = 1;

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/todos', (_req, res) => {
    res.json(todos);
  });

  app.post('/api/todos', (req, res) => {
    const title = (req.body && req.body.title || '').trim();
    if (!title) {
      return res.status(400).json({ error: 'title is required' });
    }
    const todo = { id: nextId++, title, done: false };
    todos.push(todo);
    res.status(201).json(todo);
  });

  app.patch('/api/todos/:id', (req, res) => {
    const id = Number(req.params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo) return res.status(404).json({ error: 'not found' });
    if (typeof req.body.done === 'boolean') todo.done = req.body.done;
    if (typeof req.body.title === 'string' && req.body.title.trim()) {
      todo.title = req.body.title.trim();
    }
    res.json(todo);
  });

  app.delete('/api/todos/:id', (req, res) => {
    const id = Number(req.params.id);
    const idx = todos.findIndex((t) => t.id === id);
    if (idx === -1) return res.status(404).json({ error: 'not found' });
    const [removed] = todos.splice(idx, 1);
    res.json(removed);
  });

  return app;
}

module.exports = { createApp };
