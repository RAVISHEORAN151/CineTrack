import asyncHandler from "../utils/asyncHandler.js";
import * as userService from "../services/user.service.js";

const getProfile = asyncHandler(async (req, res) => {
    const user = await userService.getProfile(req.user._id);

    res.status(200).json({
        success: true,
        message: "Profile fetched successfully.",
        data: user,
    });
});

const updateProfile = asyncHandler(async (req, res) => {
    const user = await userService.updateProfile(
        req.user._id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Profile updated successfully.",
        data: user,
    });
});

const changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;

    await userService.changePassword(
        req.user._id,
        currentPassword,
        newPassword
    );

    res.status(200).json({
        success: true,
        message: "Password changed successfully.",
    });
});

export {
    getProfile,
    updateProfile,
    changePassword,
};