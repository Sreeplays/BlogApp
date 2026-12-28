import express from "express";
import rateLimit from "express-rate-limit";
import {
  loginUser,
  registerController,
  updateProfile,
  updateProfilePic,
  userProfile,
} from "../controllers/userController.js";
import { authGuard } from "../middleware/authMiddleware.js";

const routes = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many auth attempts, please try again later." },
});

routes.post("/register", authLimiter, registerController);
routes.post("/login", authLimiter, loginUser);
routes.get("/profile", authGuard, userProfile);
routes.put("/profile/update", authGuard, updateProfile);
routes.put("/profile/update/picture", authGuard, updateProfilePic);

export default routes;