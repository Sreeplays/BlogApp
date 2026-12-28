import comments from "../models/comments.js";
import post from "../models/post.js";

const requireApproval = () => process.env.COMMENT_REQUIRE_APPROVAL === "true";

export const getCommentsByPost = async (req, res, next) => {
  try {
    const foundPost = await post.findOne({ slug: req.params.slug });
    if (!foundPost) {
      const error = new Error("Post was not found :(");
      error.statusCode = 404;
      return next(error);
    }

    const postComments = await comments
      .find({
        postId: foundPost._id,
        check: true,
        parent: null,
      })
      .sort({ createdAt: -1 })
      .populate([
        { path: "user", select: ["avatar", "name"] },
        {
          path: "replies",
          match: { check: true },
          populate: [{ path: "user", select: ["avatar", "name"] }],
        },
      ]);

    return res.status(200).json(postComments);
  } catch (error) {
    return next(error);
  }
};

export const createComment = async (req, res, next) => {
  try {
    const desc = typeof req.body.desc === "string" ? req.body.desc.trim() : "";
    const { slug, parent = null, replyOnUser = null } = req.body;

    if (!desc) {
      const error = new Error("Comment text cannot be empty");
      error.statusCode = 400;
      return next(error);
    }

    if (typeof slug !== "string" || !slug.trim()) {
      const error = new Error("Post slug is required");
      error.statusCode = 400;
      return next(error);
    }

    const foundPost = await post.findOne({ slug: slug.trim() });
    if (!foundPost) {
      const error = new Error("Post was not found :(");
      error.statusCode = 404;
      return next(error);
    }

    const newComment = new comments({
      user: req.user._id,
      desc,
      postId: foundPost._id,
      parent,
      replyOnUser,
      // Auto-approve comments unless COMMENT_REQUIRE_APPROVAL=true is set
      check: !requireApproval(),
    });

    const savedComment = await newComment.save();
    await savedComment.populate({ path: "user", select: ["avatar", "name"] });

    return res.status(201).json(savedComment);
  } catch (error) {
    return next(error);
  }
};

export const updateComment = async (req, res, next) => {
  try {
    const desc = typeof req.body.desc === "string" ? req.body.desc.trim() : "";
    if (!desc) {
      const error = new Error("Comment text cannot be empty");
      error.statusCode = 400;
      return next(error);
    }

    const foundComment = await comments.findById(req.params.commentId);
    if (!foundComment) {
      const error = new Error("Comment not found");
      error.statusCode = 404;
      return next(error);
    }

    const isOwner = foundComment.user.toString() === req.user._id.toString();
    if (!isOwner && !req.user.admin) {
      const error = new Error("Not authorized to edit this comment");
      error.statusCode = 403;
      return next(error);
    }

    foundComment.desc = desc;
    const updatedComment = await foundComment.save();
    await updatedComment.populate({ path: "user", select: ["avatar", "name"] });

    return res.status(200).json(updatedComment);
  } catch (error) {
    return next(error);
  }
};

export const deleteComment = async (req, res, next) => {
  try {
    const foundComment = await comments.findById(req.params.commentId);
    if (!foundComment) {
      const error = new Error("Comment not found");
      error.statusCode = 404;
      return next(error);
    }

    const isOwner = foundComment.user.toString() === req.user._id.toString();
    if (!isOwner && !req.user.admin) {
      const error = new Error("Not authorized to delete this comment");
      error.statusCode = 403;
      return next(error);
    }

    await comments.deleteMany({ parent: foundComment._id });
    await foundComment.deleteOne();

    return res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    return next(error);
  }
};