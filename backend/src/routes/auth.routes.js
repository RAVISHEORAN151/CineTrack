import express from "express";

import {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
} from "../controllers/auth.controller.js";

import verifyJWT from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";
import {
    registerValidator,
    loginValidator,
} from "../validators/auth.validator.js";

const router = express.Router();

// Register a new user
router.post("/register", validate(registerValidator), registerUser);

// Login user
router.post("/login", validate(loginValidator), loginUser);

// Logout user
router.post("/logout", verifyJWT, logoutUser);

// Get logged-in user
router.get("/me", verifyJWT, getCurrentUser);

export default router;