
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import env from "../config/env.js";

const generateAccessToken = (userId) => {
    return jwt.sign(
        { id: userId },
        env.JWT_SECRET,
        { expiresIn: env.JWT_EXPIRES_IN }
    );
};

const registerUser = async ({ name, email, password }) => {
    email = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new ApiError(409, "Email is already registered.");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });

    const token = generateAccessToken(user._id);

    const safeUser = user.toObject();
    delete safeUser.password;

    return {
        user: safeUser,
        token,
    };
};

const loginUser = async ({ email, password }) => {
    email = email.trim().toLowerCase();

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw new ApiError(401, "Invalid email or password.");
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new ApiError(401, "Invalid email or password.");
    }

    const token = generateAccessToken(user._id);

    const safeUser = user.toObject();
    delete safeUser.password;

    return {
        user: safeUser,
        token,
    };
};

// Fetch complete profile after login or page refresh
const getCurrentUser = async (userId) => {
    const user = await User.findById(userId).select(
        "name email bio avatar createdAt updatedAt"
    );

    if (!user) {
        throw new ApiError(404, "User not found.");
    }

    return user;
};

export {
    registerUser,
    loginUser,
    getCurrentUser,
};
