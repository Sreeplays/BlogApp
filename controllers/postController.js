import { uploadPostPicture } from "../middleware/uploadPostPicMiddleware.js";
import post from "../models/post.js";
import comments from "../models/comments.js";
import postCategories from "../models/postCategories.js";
import { fileRemoverPost } from "../utils/fileRemoverPost.js";
import { v4 as uuid4 } from "uuid";

const MAX_LIMIT = 50;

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

      try {
        let payload = {};
        if (req.body?.document) {
          try {
            payload = JSON.parse(req.body.document);
          } catch {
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
          foundPost.slug = slug.trim();
        }
        if (body && typeof body === "object") {
          foundPost.body = body;
        }
        if (Array.isArray(tags)) {
          foundPost.tags = tags;
        }
        if (Array.isArray(categories)) {
          foundPost.categories = categories;
        }

        if (req.file) {
          const oldPhoto = foundPost.photo;
          foundPost.photo = req.file.filename;
          if (oldPhoto) {
            fileRemoverPost(oldPhoto);
          }
        } else if (req.body?.removePhoto === "true") {
          if (foundPost.photo) {
            fileRemoverPost(foundPost.photo);
          }
          foundPost.photo = "";
        }

        const updatedPost = await foundPost.save();
        return res.status(200).json(updatedPost);
      } catch (error) {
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
        return res.status(200).json([]);
      }
      filter.categories = categoryDoc._id;
    }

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

    return res.status(200).json(posts);
  } catch (error) {
    return next(error);
  }
};
