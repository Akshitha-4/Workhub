// backend/index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Import database connection
import "./db/db.js";

// Import routes
import userRoutes from "./routes/users.js";
import projectRoutes from "./routes/projects.js";
import proposalRoutes from "./routes/proposals.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000" })); // Allow requests only from frontend
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "WorkHub API running..." });
});

// API routes
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/proposals", proposalRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
