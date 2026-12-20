import express from "express";

import {
    getProfile,
    updateProfile,
    changePassword,
} from "../controllers/user.controller.js";

import verifyJWT from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";
import {
    updateProfileValidator,
    changePasswordValidator,
} from "../validators/user.validator.js";

const router = express.Router();

// All user routes require authentication
router.use(verifyJWT);

// Get profile
router.get("/profile", getProfile);

// Update profile
router.patch(
    "/profile",
    validate(updateProfileValidator),
    updateProfile
);

// Change password
router.patch(
    "/change-password",
    validate(changePasswordValidator),
    changePassword
);

export default router;