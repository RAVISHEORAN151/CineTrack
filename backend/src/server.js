
import app from "./app.js";
import connectDB from "./config/db.js";
import env from "./config/env.js";

const startServer = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        // Render provides PORT through environment variables
        const PORT = env.PORT || process.env.PORT || 8000;

        // Start Express server
        const server = app.listen(PORT, "0.0.0.0", () => {
            console.log(`CineTrack server running on port ${PORT}`);
            console.log(`API URL: /api/v1`);
            console.log("Environment:", process.env.NODE_ENV || "development");
        });

        // Handle unexpected server errors
        server.on("error", (error) => {
            console.error("Server error:", error);
            process.exit(1);
        });

    } catch (error) {
        console.error("Failed to start CineTrack:", error);
        process.exit(1);
    }
};

startServer();
