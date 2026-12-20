import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import env from "../config/env.js";
import ApiError from "../utils/ApiError.js";

const verifyJWT = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next(
                new ApiError(401, "Access denied. Please login first.")
            );
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return next(
                new ApiError(401, "Authentication token is missing.")
            );
        }

        const decodedToken = jwt.verify(token, env.JWT_SECRET);

        const user = await User.findById(decodedToken.id);

        if (!user) {
            return next(
                new ApiError(401, "User not found. Please login again.")
            );
        }

        req.user = user;

        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return next(
                new ApiError(401, "Session expired. Please login again.")
            );
        }

        if (error.name === "JsonWebTokenError") {
            return next(
                new ApiError(401, "Invalid authentication token.")
            );
        }

        next(error);
    }
};

export default verifyJWT;