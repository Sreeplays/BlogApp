import { uploadPicture } from "../middleware/uploadPicMiddleware.js";
import user from "../models/user.js";
import { fileRemover } from "../utils/fileRemover.js";

const EMAIL_REGEX =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const formatUserResponse = async (userDoc, includeToken = true) => {
  const payload = {
    _id: userDoc._id,
    avatar: userDoc.avatar,
    name: userDoc.name,
    email: userDoc.email,
    verified: userDoc.verified,
    admin: userDoc.admin,
  };
  if (includeToken) {
    payload.token = await userDoc.generateJWT();
  }
  return payload;
};

export const registerController = async (req, res, next) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body.password === "string" ? req.body.password : "";

    if (!name || name.length < 3) {
      const error = new Error("Name must be at least 3 characters");
      error.statusCode = 400;
      return next(error);
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      const error = new Error("Please provide a valid email address");
      error.statusCode = 400;
      return next(error);
    }

    if (!password || password.length < 8) {
      const error = new Error("Password must be at least 8 characters");
      error.statusCode = 400;
      return next(error);
    }

    const existingUser = await user.findOne({ email });
    if (existingUser) {
      const error = new Error("User already exists");
      error.statusCode = 409;
      return next(error);
    }

    const newUser = new user({ name, email, password });
    await newUser.save();

    return res.status(201).json(await formatUserResponse(newUser, true));
  } catch (error) {
    return next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body.password === "string" ? req.body.password : "";

    if (!email || !password) {
      const error = new Error("Email and password are required");
      error.statusCode = 400;
      return next(error);
    }

    const existingUser = await user.findOne({ email });
    if (!existingUser || !(await existingUser.comparePass(password))) {
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      return next(error);
    }

    return res.status(200).json(await formatUserResponse(existingUser, true));
  } catch (error) {
    return next(error);
  }
};

export const userProfile = async (req, res, next) => {
  try {
    const foundUser = await user.findById(req.user._id);
    if (!foundUser) {
      const error = new Error("User not found!");
      error.statusCode = 404;
      return next(error);
    }

    return res.status(200).json(await formatUserResponse(foundUser, false));
  } catch (error) {
    return next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const foundUser = await user.findById(req.user._id);
    if (!foundUser) {
      const error = new Error("User not found!");
      error.statusCode = 404;
      return next(error);
    }

    if (typeof req.body.name === "string") {
      const trimmedName = req.body.name.trim();
      if (trimmedName.length < 3) {
        const error = new Error("Name must be at least 3 characters");
        error.statusCode = 400;
        return next(error);
      }
      foundUser.name = trimmedName;
    }

    if (typeof req.body.email === "string" && req.body.email.trim()) {
      const normalizedEmail = req.body.email.trim().toLowerCase();
      if (!EMAIL_REGEX.test(normalizedEmail)) {
        const error = new Error("Please provide a valid email address");
        error.statusCode = 400;
        return next(error);
      }
      if (normalizedEmail !== foundUser.email) {
        const taken = await user.findOne({ email: normalizedEmail });
        if (taken) {
          const error = new Error("Email is already in use");
          error.statusCode = 409;
          return next(error);
        }
        foundUser.email = normalizedEmail;
      }
    }

    if (req.body.password) {
      if (
        typeof req.body.password !== "string" ||
        req.body.password.length < 8
      ) {
        const error = new Error("Password must be at least 8 characters");
        error.statusCode = 400;
        return next(error);
      }
      if (await foundUser.comparePass(req.body.password)) {
        const error = new Error(
          "New password must be different from your current password"
        );
        error.statusCode = 400;
        return next(error);
      }
      foundUser.password = req.body.password;
    }

    const updatedUser = await foundUser.save();
    return res.status(200).json(await formatUserResponse(updatedUser, true));
  } catch (error) {
    return next(error);
  }
};

export const updateProfilePic = async (req, res, next) => {
  const upload = uploadPicture.single("profilePicture");
  upload(req, res, async (err) => {
    if (err) {
      return next(err);
    }

    const cleanupUploadedFile = () => {
      if (req.file?.filename) {
        fileRemover(req.file.filename);
      }
    };

    try {
      const updatedUser = await user.findById(req.user._id);
      if (!updatedUser) {
        cleanupUploadedFile();
        const error = new Error("User not found!");
        error.statusCode = 404;
        return next(error);
      }

      const previousAvatar = updatedUser.avatar;

      if (req.file) {
        updatedUser.avatar = req.file.filename;
      } else {
        updatedUser.avatar = "";
      }

      await updatedUser.save();

      // Only delete previous avatar after save succeeds
      if (previousAvatar) {
        fileRemover(previousAvatar);
      }

      return res.status(200).json(await formatUserResponse(updatedUser, true));
    } catch (error) {
      cleanupUploadedFile();
      return next(error);
    }
  });
};
