import express from "express";

import {
    addMovie,
    getMyMovies,
    getMovieById,
    updateMovie,
    deleteMovie,
    toggleWatched,
} from "../controllers/movie.controller.js";

import verifyJWT from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";
import {
    movieValidator,
    updateMovieValidator,
} from "../validators/movie.validator.js";

const router = express.Router();

// All movie routes require authentication
router.use(verifyJWT);

// Get all movies belonging to logged-in user
router.get("/", getMyMovies);

// Add a movie
router.post("/", validate(movieValidator), addMovie);

// Get a specific movie
router.get("/:id", getMovieById);

// Update movie information
router.patch(
    "/:id",
    validate(updateMovieValidator),
    updateMovie
);

// Toggle watched status
router.patch("/:id/watched", toggleWatched);

// Delete a movie
router.delete("/:id", deleteMovie);

export default router;