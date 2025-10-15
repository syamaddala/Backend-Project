import db from "../config/db.js";

// 📌 Allowed status values
const VALID_STATUSES = ["Pending", "In Progress", "Completed"];

// 📌 Fetch all tasks for logged-in user
export const fetchTasks = async (req, res) => {
  try {
    const userId = req.user.id;
    const [results] = await db.query("SELECT * FROM tasks WHERE user_id = ?", [userId]);
    res.status(200).json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Fetch a single task by ID
export const fetchTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [results] = await db.query("SELECT * FROM tasks WHERE id = ? AND user_id = ?", [id, userId]);

    if (results.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(results[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Add a new task
export const addTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const userId = req.user.id;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid task status" });
    }

    const finalStatus = status || "Pending";

    const [result] = await db.query(
      "INSERT INTO tasks (user_id, title, description, status) VALUES (?, ?, ?, ?)",
      [userId, title, description, finalStatus]
    );

    const newTask = {
      id: result.insertId,
      user_id: userId,
      title,
      description,
      status: finalStatus,
    };

    res.status(201).json({ message: "Task created successfully", task: newTask });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Modify (update) a task
export const modifyTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const userId = req.user.id;

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid task status" });
    }

    const [result] = await db.query(
      "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ? AND user_id = ?",
      [title, description, status, id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Delete a task
export const removeTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [result] = await db.query("DELETE FROM tasks WHERE id = ? AND user_id = ?", [id, userId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
