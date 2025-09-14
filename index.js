// archivo: server.js
const express = require("express");
const app = express();
const port = 3000;

// Middleware para poder leer JSON en las peticiones
app.use(express.json());

// "Base de datos" temporal en memoria
let tasks = [
  { id: 1, title: "Aprender Express", completed: false },
  { id: 2, title: "Hacer la compra", completed: true }
];

// Rutas CRUD

// Obtener todas las tareas
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Obtener una tarea por id
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: "Tarea no encontrada" });
  res.json(task);
});

// Crear una nueva tarea
app.post("/tasks", (req, res) => {
  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title: req.body.title,
    completed: req.body.completed || false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Actualizar una tarea por id
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: "Tarea no encontrada" });

  task.title = req.body.title !== undefined ? req.body.title : task.title;
  task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;

  res.json(task);
});

// Eliminar una tarea por id
app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Tarea no encontrada" });

  const deleted = tasks.splice(index, 1);
  res.json(deleted[0]);
});

// Arrancar el servidor
app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});
