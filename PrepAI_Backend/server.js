
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { rateLimit } from "express-rate-limit";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const localOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174"
];
const configuredOrigins = (process.env.CLIENT_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = [...new Set([...localOrigins, ...configuredOrigins])];

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "8mb" }));

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Welcome to PrepAI Backend API"
  });
});

app.get("/api/health", (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    success: true,
    message: databaseConnected
      ? "PrepAI backend and database are running"
      : "PrepAI backend is running, but MongoDB is not connected",
    database: databaseConnected ? "connected" : "disconnected"
  });
});

// Protect database-dependent routes while MongoDB is unavailable.
app.use("/api/auth", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: "Database is temporarily unavailable. Please try again shortly."
    });
  }
  next();
});

app.use("/api/ai", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: "Database is temporarily unavailable. Please try again shortly."
    });
  }
  next();
});

app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: "draft-7",
    legacyHeaders: false
  }),
  authRoutes
);

app.use("/api/ai", aiRoutes);

app.use((err, _req, res, _next) => {
  console.error("Server error:", err);
  res.status(500).json({
    message: "Internal server error."
  });
});

// Start the HTTP server first, so the frontend can reach it.
app.listen(PORT, () => {
  console.log(`PrepAI API running at http://localhost:${PORT}`);

  // Connect to MongoDB in the background and keep retrying if needed.
  connectDB().catch((error) => {
    console.error("Unexpected database connection error:", error.message);
  });
});
