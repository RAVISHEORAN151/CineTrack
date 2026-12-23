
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

// Allowed frontend origins
const allowedOrigins = [
    env.FRONTEND_URL?.replace(/\/$/, ""),
    "https://cine-track-8eja.vercel.app",
    "https://cine-track-8eja-git-main-hemant-sheoran.vercel.app",
    "https://cine-track-8eja-rnv4tfj5q-hemant-sheoran.vercel.app",
    "http://localhost:5173"
].filter(Boolean);

app.use(
    cors({
        origin: (origin, callback) => {
            console.log("CORS request from:", origin);

            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            console.log("Blocked origin:", origin);
            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        optionsSuccessStatus: 204,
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
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`,
    });
});

// Global error handler (must be last)
app.use(errorMiddleware);

export default app;
