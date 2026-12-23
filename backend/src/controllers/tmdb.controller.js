import asyncHandler from "../utils/asyncHandler.js";
import * as tmdbService from "../services/tmdb.service.js";

const searchMovies = asyncHandler(async (req, res) => {
    const { query, page } = req.query;

    const movies = await tmdbService.searchMovies(
        query,
        page
    );

    res.status(200).json({
        success: true,
        message: "Movies searched successfully.",
        data: movies,
    });
});

const getMovieDetails = asyncHandler(async (req, res) => {
    const movie = await tmdbService.getMovieDetails(
        req.params.tmdbId
    );

    res.status(200).json({
        success: true,
        message: "Movie details fetched successfully.",
        data: movie,
    });
});

const getPopularMovies = asyncHandler(async (req, res) => {
    const movies = await tmdbService.getPopularMovies(
        req.query.page
    );

    res.status(200).json({
        success: true,
        message: "Popular movies fetched successfully.",
        data: movies,
    });
});

const getTrendingMovies = asyncHandler(async (req, res) => {
    const movies = await tmdbService.getTrendingMovies();

    res.status(200).json({
        success: true,
        message: "Trending movies fetched successfully.",
        data: movies,
    });
});

const getMovieGenres = asyncHandler(async (req, res) => {
    const genres = await tmdbService.getMovieGenres();

    res.status(200).json({
        success: true,
        message: "Movie genres fetched successfully.",
        data: genres,
    });
});

const discoverMovies = asyncHandler(async (req, res) => {
    const movies = await tmdbService.discoverMovies(req.query);

    res.status(200).json({
        success: true,
        message: "Movies discovered successfully.",
        data: movies,
    });
});

export {
    searchMovies,
    getMovieDetails,
    getPopularMovies,
    getTrendingMovies,
    getMovieGenres,
    discoverMovies
};