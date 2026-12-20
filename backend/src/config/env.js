import dotenv from "dotenv";

dotenv.config();

const requiredEnvVariables = [
    "MONGODB_URI",
    "JWT_SECRET",
    "TMDB_ACCESS_TOKEN",
];

for (const variable of requiredEnvVariables) {
    if (!process.env[variable]) {
        throw new Error(`Missing environment variable: ${variable}`);
    }
}

const env = {
    PORT: process.env.PORT || 8000,
    MONGODB_URI: process.env.MONGODB_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
    TMDB_ACCESS_TOKEN: process.env.TMDB_ACCESS_TOKEN,
    TMDB_BASE_URL: process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3",
    FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5174",
};

export default env;