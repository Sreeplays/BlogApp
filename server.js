import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import connectedDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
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
  })
);

app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "BlogApp API is running" });
});

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(invalidURLHandler);
app.use(errorResponseHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));