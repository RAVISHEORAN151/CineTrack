import express from "express";

import {
    searchMovies,
    getMovieDetails,
    getPopularMovies,
    getTrendingMovies,
    getMovieGenres,
} from "../controllers/tmdb.controller.js";

const router = express.Router();

// Search movies
router.get("/search", searchMovies);

// Popular movies
router.get("/popular", getPopularMovies);

// Trending movies
router.get("/trending", getTrendingMovies);

// Movie genres
router.get("/genres", getMovieGenres);

// Movie details by TMDB ID
router.get("/movie/:tmdbId", getMovieDetails);

export default router;