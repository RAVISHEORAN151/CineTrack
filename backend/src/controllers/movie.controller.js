import asyncHandler from "../utils/asyncHandler.js";
import * as movieService from "../services/movie.service.js";

const addMovie = asyncHandler(async (req, res) => {
    const movie = await movieService.addMovie(
        req.user._id,
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Movie added successfully.",
        data: movie,
    });
});

const getMyMovies = asyncHandler(async (req, res) => {
    const movies = await movieService.getMyMovies(
        req.user._id,
        req.query
    );

    res.status(200).json({
        success: true,
        message: "Movies fetched successfully.",
        data: movies,
    });
});

const getMovieById = asyncHandler(async (req, res) => {
    const movie = await movieService.getMovieById(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        message: "Movie fetched successfully.",
        data: movie,
    });
});

const updateMovie = asyncHandler(async (req, res) => {
    const movie = await movieService.updateMovie(
        req.user._id,
        req.params.id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Movie updated successfully.",
        data: movie,
    });
});

const deleteMovie = asyncHandler(async (req, res) => {
    await movieService.deleteMovie(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        message: "Movie deleted successfully.",
    });
});

const toggleWatched = asyncHandler(async (req, res) => {
    const movie = await movieService.toggleWatched(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        message: "Movie watch status updated.",
        data: movie,
    });
});

export {
    addMovie,
    getMyMovies,
    getMovieById,
    updateMovie,
    deleteMovie,
    toggleWatched,
};