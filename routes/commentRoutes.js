import express from "express";
import { authGuard } from "../middleware/authMiddleware.js";
import {
  createComment,
  deleteComment,
  getCommentsByPost,
  updateComment,
} from "../controllers/commentsController.js";

const commentRoutes = express.Router();

commentRoutes.get("/:slug", getCommentsByPost);
commentRoutes.post("/", authGuard, createComment);
commentRoutes.put("/:commentId", authGuard, updateComment);
commentRoutes.delete("/:commentId", authGuard, deleteComment);

export default commentRoutes;