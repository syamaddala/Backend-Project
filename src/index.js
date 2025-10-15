import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/v1/authRoutes.js";
import taskRoutes from "./routes/v1/taskRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js"; // ✅ Import error middleware
import "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

// ✅ Root test route
app.get("/", (req, res) => {
  res.send("✅ Task API is running...");
});

// ✅ Handle unknown routes
app.use(notFound);

// ✅ Global error handler (must be last)
app.use(errorHandler);

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
