import asyncHandler from "../utils/asyncHandler.js";
import * as authService from "../services/auth.service.js";

const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    const user = await authService.registerUser({
        name,
        email,
        password,
    });

    res.status(201).json({
        success: true,
        message: "Registration successful.",
        data: user,
    });
});

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const result = await authService.loginUser({
        email,
        password,
    });

    res.status(200).json({
        success: true,
        message: "Login successful.",
        data: result,
    });
});

const logoutUser = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        message: "Logout successful.",
    });
});

const getCurrentUser = asyncHandler(async (req, res) => {
    const user = await authService.getCurrentUser(req.user._id);

    res.status(200).json({
        success: true,
        message: "User details fetched successfully.",
        data: user,
    });
});

export {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
};