import mongoose from "mongoose";
import comments from "../models/comments.js";
import post from "../models/post.js";
import user from "../models/user.js";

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

    let validatedParent = null;
    if (parent !== null && parent !== "") {
      if (!mongoose.Types.ObjectId.isValid(parent)) {
        const error = new Error("Invalid parent comment ID");
        error.statusCode = 400;
        return next(error);
      }

      const parentComment = await comments.findById(parent);
      if (!parentComment) {
        const error = new Error("Parent comment not found");
        error.statusCode = 404;
        return next(error);
      }

      if (parentComment.postId.toString() !== foundPost._id.toString()) {
        const error = new Error("Parent comment does not belong to this post");
        error.statusCode = 400;
        return next(error);
      }

      if (parentComment.parent !== null) {
        const error = new Error("Replies can only be nested one level deep");
        error.statusCode = 400;
        return next(error);
      }

      validatedParent = parentComment._id;
    }

    let validatedReplyOnUser = null;
    if (replyOnUser !== null && replyOnUser !== "") {
      if (!mongoose.Types.ObjectId.isValid(replyOnUser)) {
        const error = new Error("Invalid replyOnUser ID");
        error.statusCode = 400;
        return next(error);
      }

      const targetUser = await user.findById(replyOnUser).select("_id");
      if (!targetUser) {
        const error = new Error("Target user for reply not found");
        error.statusCode = 404;
        return next(error);
      }

      validatedReplyOnUser = targetUser._id;
    }

    const newComment = new comments({
      user: req.user._id,
      desc,
      postId: foundPost._id,
      parent: validatedParent,
      replyOnUser: validatedReplyOnUser,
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

export const approveComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      const error = new Error("Invalid comment ID");
      error.statusCode = 400;
      return next(error);
    }

    const foundComment = await comments.findById(commentId);
    if (!foundComment) {
      const error = new Error("Comment not found");
      error.statusCode = 404;
      return next(error);
    }

    const nextCheck =
      typeof req.body?.check === "boolean" ? req.body.check : true;
    foundComment.check = nextCheck;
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