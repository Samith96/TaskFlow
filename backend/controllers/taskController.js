const Task = require('../models/Task');

// GET /api/tasks – list the logged-in user's tasks, newest first
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

// POST /api/tasks – create a task
const createTask = async (req, res, next) => {
  try {
    const { title, description, priority } = req.body;
    const task = await Task.create({ user: req.user._id, title, description, priority });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

// PUT /api/tasks/:id – update a task (title, description, priority, completed)
const updateTask = async (req, res, next) => {
  try {
    // Match BOTH the id and the owner, so you cannot edit someone else's task.
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    // Only update the fields that were actually sent.
    const fields = ['title', 'description', 'priority', 'completed'];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) task[f] = req.body[f];
    });

    const updated = await task.save(); // save() runs schema validation
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.json({ message: 'Task deleted', id: task._id });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
