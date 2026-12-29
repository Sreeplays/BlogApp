import express from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "../controllers/categoryController.js";
import { adminGuard, authGuard } from "../middleware/authMiddleware.js";

const categoryRoutes = express.Router();

categoryRoutes
  .route("/")
  .get(getAllCategories)
  .post(authGuard, adminGuard, createCategory);

categoryRoutes
  .route("/:id")
  .put(authGuard, adminGuard, updateCategory)
  .delete(authGuard, adminGuard, deleteCategory);

export default categoryRoutes;
