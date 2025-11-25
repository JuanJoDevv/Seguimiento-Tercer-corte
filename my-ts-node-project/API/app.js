
const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs-extra');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(bodyParser.json());

const readData = async () => {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const writeData = async (data) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
};

app.get('/api/todos', async (req, res) => {
  const todos = await readData();
  res.json(todos);
});

app.get('/api/todos/:id', async (req, res) => {
  const todos = await readData();
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo no encontrado' });
  res.json(todo);
});

app.post('/api/todos', async (req, res) => {
  const { title, completed } = req.body;
  if (!title) return res.status(400).json({ error: 'El campo "title" es obligatorio' });

  const todos = await readData();
  const newTodo = {
    id: todos.length ? todos[todos.length - 1].id + 1 : 1,
    title,
    completed: completed || false
  };
  todos.push(newTodo);
  await writeData(todos);
  res.status(201).json(newTodo);
});

app.put('/api/todos/:id', async (req, res) => {
  const { title, completed } = req.body;
  if (!title) return res.status(400).json({ error: 'El campo "title" es obligatorio' });

  const todos = await readData();
  const index = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Todo no encontrado' });

  todos[index] = { id: todos[index].id, title, completed: completed || false };
  await writeData(todos);
  res.json(todos[index]);
});

app.patch('/api/todos/:id', async (req, res) => {
  const { title, completed } = req.body;
  if (!title && completed === undefined) return res.status(400).json({ error: 'Se requiere al menos un campo para actualizar' });

  const todos = await readData();
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo no encontrado' });

  if (title) todo.title = title;
  if (completed !== undefined) todo.completed = completed;

  await writeData(todos);
  res.json(todo);
});

app.delete('/api/todos/:id', async (req, res) => {
  const todos = await readData();
  const index = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Todo no encontrado' });

  const deleted = todos.splice(index, 1)[0];
  await writeData(todos);
  res.json(deleted);
});

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
