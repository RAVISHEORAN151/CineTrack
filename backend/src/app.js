import express from "express";
import cors from "cors";
import env from "./config/env.js";

// Routes
import authRoutes from "./routes/auth.routes.js";
import movieRoutes from "./routes/movie.routes.js";
import userRoutes from "./routes/user.routes.js";
import tmdbRoutes from "./routes/tmdb.routes.js";

// Middleware
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

// CORS configuration
app.use(
    cors({
        origin: env.FRONTEND_URL,
        credentials: true,
    })
);

// Parse JSON requests
app.use(express.json({ limit: "10mb" }));

// Parse URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// API health check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to CineTrack API",
    });
});

// API routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/movies", movieRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/tmdb", tmdbRoutes);

// 404 route handler
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`,
    });
});

// Global error handler (must be last)
app.use(errorMiddleware);

export default app;