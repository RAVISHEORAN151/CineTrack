
import Movie from "../models/movie.model.js";
import UserMovie from "../models/userMovie.model.js";
import ApiError from "../utils/ApiError.js";

const populateMovie = {
    path: "movie",
};

const addMovie = async (userId, data) => {
    const movieData = data.movie || data;

    const {
        tmdbId,
        title,
        overview,
        posterPath,
        backdropPath,
        releaseDate,
        genres,
        voteAverage,
        runtime,
        originalLanguage,
    } = movieData;

    if (!tmdbId || !title) {
        throw new ApiError(400, "TMDB ID and movie title are required.");
    }

    let movie = await Movie.findOne({ tmdbId });

    if (!movie) {
        movie = await Movie.create({
            tmdbId,
            title,
            overview,
            posterPath,
            backdropPath,
            releaseDate: releaseDate || null,
            genres,
            voteAverage,
            runtime,
            originalLanguage,
        });
    }

    const existingEntry = await UserMovie.findOne({
        user: userId,
        movie: movie._id,
    });

    if (existingEntry) {
        throw new ApiError(409, "Movie already exists in your collection.");
    }

    const status = data.status || "watchlist";

    const userMovie = await UserMovie.create({
        user: userId,
        movie: movie._id,
        watched: data.watched ?? status === "completed",
        personalRating: data.personalRating ?? null,
        status,
        notes: data.notes || "",
        watchedAt: data.watchedAt || null,
    });

    return UserMovie.findById(userMovie._id).populate(populateMovie);
};

const getMyMovies = async (userId, query) => {
    const filter = { user: userId };

    if (query.status) {
        filter.status = query.status;
    }

    if (query.watched !== undefined) {
        filter.watched = query.watched === "true";
    }

    let movies = await UserMovie.find(filter)
        .populate(populateMovie)
        .sort({ createdAt: -1 });

    if (query.search) {
        const search = query.search.toLowerCase();

        movies = movies.filter((item) =>
            item.movie?.title?.toLowerCase().includes(search)
        );
    }

    if (query.genre) {
        movies = movies.filter((item) =>
            item.movie?.genres?.some(
                (genre) => genre.toLowerCase() === query.genre.toLowerCase()
            )
        );
    }

    return movies;
};

const getMovieById = async (userId, movieId) => {
    const movie = await UserMovie.findOne({
        _id: movieId,
        user: userId,
    }).populate(populateMovie);

    if (!movie) {
        throw new ApiError(404, "Movie not found in your collection.");
    }

    return movie;
};

const updateMovie = async (userId, movieId, data) => {
    const userMovie = await UserMovie.findOne({
        _id: movieId,
        user: userId,
    });

    if (!userMovie) {
        throw new ApiError(404, "Movie not found in your collection.");
    }

    // Update movie information
    const movieUpdates = {};

    if (data.title !== undefined) {
        movieUpdates.title = data.title.trim();
    }

    if (data.overview !== undefined) {
        movieUpdates.overview = data.overview;
    }

    if (data.posterPath !== undefined) {
        movieUpdates.posterPath = data.posterPath;
    }

    if (data.releaseDate !== undefined) {
        movieUpdates.releaseDate = data.releaseDate || null;
    }

    if (data.genres !== undefined) {
        movieUpdates.genres = data.genres;
    }

    if (Object.keys(movieUpdates).length > 0) {
        await Movie.findByIdAndUpdate(
            userMovie.movie,
            { $set: movieUpdates },
            { new: true, runValidators: true }
        );
    }

    // Update user-specific movie information
    const userUpdates = {};

    const allowedUserFields = [
        "watched",
        "personalRating",
        "status",
        "notes",
        "watchedAt",
    ];

    for (const field of allowedUserFields) {
        if (data[field] !== undefined) {
            userUpdates[field] = data[field];
        }
    }

    if (userUpdates.status !== undefined) {
        userUpdates.watched = userUpdates.status === "completed";
    } else if (userUpdates.watched !== undefined) {
        userUpdates.status = userUpdates.watched
            ? "completed"
            : "watchlist";
    }

    if (userUpdates.watched === true && !userUpdates.watchedAt) {
        userUpdates.watchedAt = new Date();
    }

    if (userUpdates.watched === false) {
        userUpdates.watchedAt = null;
    }

    if (Object.keys(movieUpdates).length === 0 &&
        Object.keys(userUpdates).length === 0) {
        throw new ApiError(400, "No valid movie fields provided for update.");
    }

    if (Object.keys(userUpdates).length > 0) {
        Object.assign(userMovie, userUpdates);
        await userMovie.save();
    }

    return UserMovie.findById(movieId).populate(populateMovie);
};

const deleteMovie = async (userId, movieId) => {
    const movie = await UserMovie.findOneAndDelete({
        _id: movieId,
        user: userId,
    });

    if (!movie) {
        throw new ApiError(404, "Movie not found in your collection.");
    }

    return movie;
};

const toggleWatched = async (userId, movieId) => {
    const movie = await UserMovie.findOne({
        _id: movieId,
        user: userId,
    });

    if (!movie) {
        throw new ApiError(404, "Movie not found in your collection.");
    }

    movie.watched = !movie.watched;
    movie.status = movie.watched ? "completed" : "watchlist";
    movie.watchedAt = movie.watched ? new Date() : null;

    await movie.save();

    return UserMovie.findById(movie._id).populate(populateMovie);
};

export {
    addMovie,
    getMyMovies,
    getMovieById,
    updateMovie,
    deleteMovie,
    toggleWatched,
};
