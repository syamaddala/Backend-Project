import express from "express";
import {
  fetchTasks,
  fetchTask,
  addTask,
  modifyTask,
  removeTask,
} from "../../controllers/taskController.js";
import { protect, authorize } from "../../middleware/authMiddleware.js";
import { validateTask } from "../../middleware/validateTask.js"; // ✅ Add validation middleware

const router = express.Router();

/**
 * 🛡️ All routes below require authentication.
 */
router.use(protect);

/**
 * @route GET /api/v1/tasks
 * @desc Fetch all tasks for the logged-in user
 */
router.get("/", fetchTasks);

/**
 * @route GET /api/v1/tasks/:id
 * @desc Fetch single task by ID
 */
router.get("/:id", fetchTask);

/**
 * @route POST /api/v1/tasks
 * @desc Create a new task
 */
router.post("/", validateTask, addTask); // ✅ Validate input before adding

/**
 * @route PUT /api/v1/tasks/:id
 * @desc Update an existing task
 */
router.put("/:id", validateTask, modifyTask); // ✅ Validate before updating

/**
 * @route DELETE /api/v1/tasks/:id
 * @desc Delete a task — restricted to admins only
 */
router.delete("/:id", authorize("admin"), removeTask);

export default router;
