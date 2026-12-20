
import bcrypt from "bcrypt";

import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";

const getProfile = async (userId) => {
    const user = await User.findById(userId).select(
        "name email bio avatar createdAt updatedAt"
    );

    if (!user) {
        throw new ApiError(404, "User not found.");
    }

    return user;
};

const updateProfile = async (userId, data) => {
    const updates = {};

    if (data.name !== undefined) {
        updates.name = data.name.trim();
    }

    if (data.bio !== undefined) {
        updates.bio = data.bio.trim();
    }

    if (data.avatar !== undefined) {
        updates.avatar = data.avatar;
    }

    if (Object.keys(updates).length === 0) {
        throw new ApiError(400, "No valid profile fields provided.");
    }

    const user = await User.findByIdAndUpdate(
        userId,
        { $set: updates },
        {
            new: true,
            runValidators: true,
        }
    ).select("name email bio avatar createdAt updatedAt");

    if (!user) {
        throw new ApiError(404, "User not found.");
    }

    return user;
};

const changePassword = async (
    userId,
    currentPassword,
    newPassword
) => {
    const user = await User.findById(userId).select("+password");

    if (!user) {
        throw new ApiError(404, "User not found.");
    }

    const isPasswordCorrect = await bcrypt.compare(
        currentPassword,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new ApiError(400, "Current password is incorrect.");
    }

    user.password = await bcrypt.hash(newPassword, 12);

    await user.save();

    return true;
};

export {
    getProfile,
    updateProfile,
    changePassword,
};
