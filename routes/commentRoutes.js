import express from "express";
import { adminGuard, authGuard } from "../middleware/authMiddleware.js";
import {
  approveComment,
  createComment,
  deleteComment,
  getCommentsByPost,
  updateComment,
} from "../controllers/commentsController.js";

const commentRoutes = express.Router();

commentRoutes.get("/:slug", getCommentsByPost);
commentRoutes.post("/", authGuard, createComment);
commentRoutes.patch("/:commentId/approve", authGuard, adminGuard, approveComment);
commentRoutes.put("/:commentId", authGuard, updateComment);
commentRoutes.delete("/:commentId", authGuard, deleteComment);

export default commentRoutes;