import app from "./app.js";
import connectDB from "./config/db.js";
import env from "./config/env.js";

const startServer = async () => {
    try {
        // Connect to MongoDB first
        await connectDB();

        // Start Express server
        const server = app.listen(env.PORT, () => {
            console.log(`CineTrack server running on http://localhost:${env.PORT}`);
            console.log(`API URL: http://localhost:${env.PORT}/api/v1`);
            console.log("Environment:", process.env.NODE_ENV || "development");
        });

        // Handle unexpected server errors
        server.on("error", (error) => {
            console.error("Server error:", error.message);
            process.exit(1);
        });

    } catch (error) {
        console.error("Failed to start CineTrack:", error.message);
        process.exit(1);
    }
};

startServer();