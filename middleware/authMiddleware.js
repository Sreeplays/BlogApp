import jwt from "jsonwebtoken";
import user from "../models/user.js";

export const authGuard = async (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    try {
      const token = req.headers.authorization.split(" ")[1];
      if (!token) {
        const err = new Error("Not authorized, token missing");
        err.statusCode = 401;
        return next(err);
      }

      const { id } = jwt.verify(token, process.env.JWT_SECRET);
      const foundUser = await user.findById(id).select("-password");

      if (!foundUser) {
        const err = new Error("Not authorized, user no longer exists");
        err.statusCode = 401;
        return next(err);
      }

      req.user = foundUser;
      return next();
    } catch {
      const err = new Error("Not authorized, token failed");
      err.statusCode = 401;
      return next(err);
    }
  }

  const error = new Error("Not authorized, no token passed");
  error.statusCode = 401;
  return next(error);
};

export const adminGuard = (req, res, next) => {
  if (req.user && req.user.admin) {
    return next();
  }
  const error = new Error("Not authorized as an admin");
  error.statusCode = 403;
  return next(error);
};