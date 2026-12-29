import mongoose from "mongoose";
import { uploadPostPicture } from "../middleware/uploadPostPicMiddleware.js";
import post from "../models/post.js";
import comments from "../models/comments.js";
import postCategories from "../models/postCategories.js";
import { fileRemoverPost } from "../utils/fileRemoverPost.js";
import { v4 as uuid4 } from "uuid";

const MAX_LIMIT = 50;
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_SLUGS = new Set(["allposts", "admin", "tags"]);

export const createPost = async (req, res, next) => {
  try {
    const newPost = new post({
      title: "Sample Title",
      caption: "Sample Caption",
      slug: uuid4(),
      body: {
        type: "doc",
        content: [],
      },
      user: req.user._id,
      photo: "",
    });
    const createdPost = await newPost.save();
    return res.status(201).json(createdPost);
  } catch (error) {
    return next(error);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const foundPost = await post.findOne({ slug: req.params.slug });
    if (!foundPost) {
      const error = new Error("Post was not found :(");
      error.statusCode = 404;
      return next(error);
    }

    const upload = uploadPostPicture.single("postPicture");

    upload(req, res, async (err) => {
      if (err) {
        return next(err);
      }

      const cleanupUploadedFile = () => {
        if (req.file?.filename) {
          fileRemoverPost(req.file.filename);
        }
      };

      try {
        let payload = {};
        if (req.body?.document) {
          try {
            payload = JSON.parse(req.body.document);
          } catch {
            cleanupUploadedFile();
            const parseError = new Error("Invalid post document JSON");
            parseError.statusCode = 400;
            return next(parseError);
          }
        }

        // Explicitly whitelist editable fields (prevent overwriting post owner `user`)
        const { title, caption, slug, body, tags, categories } = payload;

        if (typeof title === "string" && title.trim()) {
          foundPost.title = title.trim();
        }
        if (typeof caption === "string" && caption.trim()) {
          foundPost.caption = caption.trim();
        }
        if (typeof slug === "string" && slug.trim()) {
          const normalizedSlug = slug.trim().toLowerCase();
          if (RESERVED_SLUGS.has(normalizedSlug)) {
            cleanupUploadedFile();
            const slugError = new Error(
              `Slug "${normalizedSlug}" is reserved and cannot be used`
            );
            slugError.statusCode = 400;
            return next(slugError);
          }
          if (!SLUG_REGEX.test(normalizedSlug)) {
            cleanupUploadedFile();
            const slugError = new Error(
              "Slug must contain only lowercase letters, numbers, and hyphens"
            );
            slugError.statusCode = 400;
            return next(slugError);
          }
          foundPost.slug = normalizedSlug;
        }
        if (body && typeof body === "object") {
          foundPost.body = body;
        }
        if (Array.isArray(tags)) {
          foundPost.tags = tags
            .filter((tag) => typeof tag === "string" && tag.trim())
            .map((tag) => tag.trim());
        }
        if (Array.isArray(categories)) {
          const invalidId = categories.find(
            (id) => !mongoose.Types.ObjectId.isValid(id)
          );
          if (invalidId !== undefined) {
            cleanupUploadedFile();
            const catError = new Error("Invalid category ID in categories list");
            catError.statusCode = 400;
            return next(catError);
          }
          foundPost.categories = categories;
        }

        const oldPhoto = foundPost.photo;
        let shouldRemoveOldPhoto = false;

        if (req.file) {
          foundPost.photo = req.file.filename;
          shouldRemoveOldPhoto = Boolean(oldPhoto);
        } else if (req.body?.removePhoto === "true") {
          foundPost.photo = "";
          shouldRemoveOldPhoto = Boolean(oldPhoto);
        }

        const updatedPost = await foundPost.save();

        // Only remove the old photo after save succeeds
        if (shouldRemoveOldPhoto) {
          fileRemoverPost(oldPhoto);
        }

        await updatedPost.populate([
          { path: "user", select: ["avatar", "name", "verified"] },
          { path: "categories", select: ["name"] },
        ]);

        return res.status(200).json(updatedPost);
      } catch (error) {
        cleanupUploadedFile();
        return next(error);
      }
    });
  } catch (error) {
    return next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const deletedPost = await post.findOneAndDelete({ slug: req.params.slug });
    if (!deletedPost) {
      const error = new Error("Post was not found!");
      error.statusCode = 404;
      return next(error);
    }

    if (deletedPost.photo) {
      fileRemoverPost(deletedPost.photo);
    }

    await comments.deleteMany({ postId: deletedPost._id });

    return res.status(200).json({
      message: "Post and related comments deleted successfully!",
      post: deletedPost,
    });
  } catch (error) {
    return next(error);
  }
};

export const getPost = async (req, res, next) => {
  try {
    const foundPost = await post.findOne({ slug: req.params.slug }).populate([
      {
        path: "user",
        select: ["avatar", "name", "verified"],
      },
      {
        path: "categories",
        select: ["name"],
      },
      {
        path: "comment",
        match: {
          check: true,
          parent: null,
        },
        populate: [
          {
            path: "user",
            select: ["avatar", "name"],
          },
          {
            path: "replies",
            match: {
              check: true,
            },
            populate: [
              {
                path: "user",
                select: ["avatar", "name"],
              },
            ],
          },
        ],
      },
    ]);

    if (!foundPost) {
      const error = new Error("Post was not found :(");
      error.statusCode = 404;
      return next(error);
    }

    return res.status(200).json(foundPost);
  } catch (error) {
    return next(error);
  }
};

export const getAllTags = async (req, res, next) => {
  try {
    const tags = await post.aggregate([
      { $unwind: "$tags" },
      { $match: { tags: { $type: "string", $ne: "" } } },
      { $group: { _id: "$tags", count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $project: { _id: 0, tag: "$_id", count: 1 } },
    ]);

    return res.status(200).json(tags);
  } catch (error) {
    return next(error);
  }
};

export const getAllPosts = async (req, res, next) => {
  try {
    const rawLimit = Number.parseInt(req.query.limit, 10);
    const limit =
      Number.isFinite(rawLimit) && rawLimit > 0
        ? Math.min(rawLimit, MAX_LIMIT)
        : 20;

    const rawPage = Number.parseInt(req.query.page, 10);
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
    const skip = (page - 1) * limit;

    const filter = {};

    if (typeof req.query.search === "string" && req.query.search.trim()) {
      const escaped = req.query.search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: { $regex: escaped, $options: "i" } },
        { caption: { $regex: escaped, $options: "i" } },
      ];
    }

    if (typeof req.query.tag === "string" && req.query.tag.trim()) {
      filter.tags = req.query.tag.trim();
    }

    if (typeof req.query.category === "string" && req.query.category.trim()) {
      const categoryDoc = await postCategories.findOne({
        name: req.query.category.trim(),
      });
      if (!categoryDoc) {
        res.set("x-total-count", "0");
        res.set("x-total-pages", "0");
        return res.status(200).json([]);
      }
      filter.categories = categoryDoc._id;
    }

    const totalCount = await post.countDocuments(filter);
    const totalPages = Math.ceil(totalCount / limit);

    const posts = await post
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate([
        {
          path: "user",
          select: ["avatar", "name", "verified"],
        },
        {
          path: "categories",
          select: ["name"],
        },
      ]);

    res.set("x-total-count", String(totalCount));
    res.set("x-total-pages", String(totalPages));
    return res.status(200).json(posts);
  } catch (error) {
    return next(error);
  }
};
