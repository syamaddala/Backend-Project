// src/middleware/validateTask.js
const VALID_STATUSES = ["Pending", "In Progress", "Completed"];

// Middleware to validate task input
export const validateTask = (req, res, next) => {
  const { title, description, status } = req.body;

  // Title and description are required
  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  // Validate status if provided
  if (status && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({ message: `Invalid status. Allowed: ${VALID_STATUSES.join(", ")}` });
  }

  next(); // ✅ Proceed if valid
};
