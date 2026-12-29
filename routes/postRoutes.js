import express from "express";
import {
  createPost,
  deletePost,
  getAllPosts,
  getAllTags,
  getPost,
  updatePost,
} from "../controllers/postController.js";
import { adminGuard, authGuard } from "../middleware/authMiddleware.js";

const postRoutes = express.Router();

postRoutes.route("/").post(authGuard, adminGuard, createPost).get(getAllPosts);
// Must be defined before /:slug so "tags" is not treated as a post slug
postRoutes.get("/tags", getAllTags);
postRoutes
  .route("/:slug")
  .put(authGuard, adminGuard, updatePost)
  .delete(authGuard, adminGuard, deletePost)
  .get(getPost);

export default postRoutes;
