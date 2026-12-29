import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import connectedDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import {
  errorResponseHandler,
  invalidURLHandler,
} from "./middleware/errorHandler.js";

dotenv.config();
connectedDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure upload directories exist on fresh hosts/containers
fs.mkdirSync(path.join(__dirname, "uploads/profile"), { recursive: true });
fs.mkdirSync(path.join(__dirname, "uploads/postUploads"), { recursive: true });

const app = express();

// Trust first reverse proxy so express-rate-limit tracks real client IPs
app.set("trust proxy", 1);

// Security headers (allow cross-origin loading of uploaded images)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// CORS configuration from CLIENT_URL (comma-separated origins)
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      const err = new Error("Not allowed by CORS");
      err.statusCode = 403;
      return callback(err);
    },
    credentials: true,
    exposedHeaders: ["x-total-count", "x-total-pages"],
  })
);

app.use(express.json({ limit: "2mb" }));

const DB_STATES = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "BlogApp API is running" });
});

app.get("/api/health", (req, res) => {
  const readyState = mongoose.connection.readyState;
  const isConnected = readyState === 1;
  res.status(isConnected ? 200 : 503).json({
    status: isConnected ? "ok" : "degraded",
    dbState: readyState,
    dbStatus: DB_STATES[readyState] || "unknown",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/categories", categoryRoutes);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(invalidURLHandler);
app.use(errorResponseHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));