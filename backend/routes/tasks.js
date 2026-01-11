const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

// CREATE TASK (WITH PRIORITY)
router.post("/", auth, async (req, res) => {
  try {
    const { title, priority } = req.body;

    const task = new Task({
      title,
      priority,              // ⭐ priority added
      createdBy: req.userId  // ✅ matches your middleware
    });

    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET TASKS
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ createdBy: req.userId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE TASK
router.put("/:id", auth, async (req, res) => {
  try {
    await Task.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.userId },
      {
        title: req.body.title,
        priority: req.body.priority, // ⭐ allow updating priority
      }
    );
    res.json({ message: "Task updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE TASK
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.userId, // ✅ FIXED (was wrong before)
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
