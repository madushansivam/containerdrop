const express = require('express');
const app = express();
app.use(express.json());

const tasks = [];

app.get('/health', (req, res) => res.json({ status: 'alive', version: '1.0.0', uptime: process.uptime() }));
app.get('/tasks', (req, res) => res.json(tasks));
app.post('/tasks', (req, res) => {
  const task = { id: Date.now(), title: req.body.title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});
app.patch('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'not found' });
  task.done = true;
  res.json(task);
});

app.listen(3000, () => console.log('ContainerDrop running on port 3000'));
