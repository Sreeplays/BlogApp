import { Schema, model } from "mongoose";

const postCategoriesSchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
);

const postCategories = model("postCategories", postCategoriesSchema);
export default postCategories;