import mongoose from "mongoose";
import postCategories from "../models/postCategories.js";
import post from "../models/post.js";

export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await postCategories.find({}).sort({ name: 1 });
    return res.status(200).json(categories);
  } catch (error) {
    return next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    if (!name) {
      const error = new Error("Category name is required");
      error.statusCode = 400;
      return next(error);
    }

    const existing = await postCategories.findOne({ name });
    if (existing) {
      const error = new Error("Category already exists");
      error.statusCode = 409;
      return next(error);
    }

    const category = await postCategories.create({ name });
    return res.status(201).json(category);
  } catch (error) {
    return next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error("Invalid category ID");
      error.statusCode = 400;
      return next(error);
    }

    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    if (!name) {
      const error = new Error("Category name is required");
      error.statusCode = 400;
      return next(error);
    }

    const category = await postCategories.findById(id);
    if (!category) {
      const error = new Error("Category not found");
      error.statusCode = 404;
      return next(error);
    }

    const duplicate = await postCategories.findOne({
      name,
      _id: { $ne: id },
    });
    if (duplicate) {
      const error = new Error("Category name is already in use");
      error.statusCode = 409;
      return next(error);
    }

    category.name = name;
    const updated = await category.save();
    return res.status(200).json(updated);
  } catch (error) {
    return next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error("Invalid category ID");
      error.statusCode = 400;
      return next(error);
    }

    const deleted = await postCategories.findByIdAndDelete(id);
    if (!deleted) {
      const error = new Error("Category not found");
      error.statusCode = 404;
      return next(error);
    }

    // Remove the deleted category reference from any posts using it
    await post.updateMany(
      { categories: deleted._id },
      { $pull: { categories: deleted._id } }
    );

    return res
      .status(200)
      .json({ message: "Category deleted successfully", category: deleted });
  } catch (error) {
    return next(error);
  }
};
