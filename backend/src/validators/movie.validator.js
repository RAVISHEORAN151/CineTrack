
const movieValidator = (data) => {
    const errors = [];
    const movie = data.movie || data;

    if (!movie.tmdbId) {
        errors.push("TMDB movie ID is required");
    } else if (
        !Number.isInteger(Number(movie.tmdbId)) ||
        Number(movie.tmdbId) <= 0
    ) {
        errors.push("TMDB movie ID must be a positive integer");
    }

    if (!movie.title || !movie.title.trim()) {
        errors.push("Movie title is required");
    }

    if (
        data.personalRating !== undefined &&
        data.personalRating !== null &&
        (
            typeof data.personalRating !== "number" ||
            data.personalRating < 0 ||
            data.personalRating > 10
        )
    ) {
        errors.push("Personal rating must be between 0 and 10");
    }

    const validStatuses = [
        "watchlist",
        "watching",
        "completed",
        "dropped",
    ];

    if (
        data.status !== undefined &&
        !validStatuses.includes(data.status)
    ) {
        errors.push("Invalid movie status");
    }

    if (
        data.notes !== undefined &&
        (
            typeof data.notes !== "string" ||
            data.notes.length > 1000
        )
    ) {
        errors.push("Notes cannot exceed 1000 characters");
    }

    return errors;
};

const updateMovieValidator = (data) => {
    const errors = [];

    const validStatuses = [
        "watchlist",
        "watching",
        "completed",
        "dropped",
    ];

    const allowedFields = [
        "watched",
        "personalRating",
        "status",
        "notes",
        "watchedAt",
        "title",
        "overview",
        "posterPath",
        "releaseDate",
        "genres",
    ];

    const providedFields = Object.keys(data);

    if (providedFields.length === 0) {
        errors.push("At least one field is required for update");
        return errors;
    }

    const invalidFields = providedFields.filter(
        (field) => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        errors.push(`Invalid fields: ${invalidFields.join(", ")}`);
    }

    if (
        data.title !== undefined &&
        (
            typeof data.title !== "string" ||
            !data.title.trim() ||
            data.title.length > 80
        )
    ) {
        errors.push("Movie title must be between 1 and 80 characters");
    }

    if (
        data.overview !== undefined &&
        (
            typeof data.overview !== "string" ||
            data.overview.length > 500
        )
    ) {
        errors.push("Description cannot exceed 500 characters");
    }

    if (
        data.posterPath !== undefined &&
        typeof data.posterPath !== "string"
    ) {
        errors.push("Poster URL must be a string");
    }

    if (
        data.genres !== undefined &&
        (
            !Array.isArray(data.genres) ||
            !data.genres.every((genre) => typeof genre === "string")
        )
    ) {
        errors.push("Genres must be an array of strings");
    }

    if (
        data.releaseDate !== undefined &&
        data.releaseDate !== null &&
        Number.isNaN(Date.parse(data.releaseDate))
    ) {
        errors.push("Invalid release date");
    }

    if (
        data.watched !== undefined &&
        typeof data.watched !== "boolean"
    ) {
        errors.push("Watched must be true or false");
    }

    if (
        data.personalRating !== undefined &&
        data.personalRating !== null &&
        (
            typeof data.personalRating !== "number" ||
            data.personalRating < 0 ||
            data.personalRating > 10
        )
    ) {
        errors.push("Personal rating must be between 0 and 10");
    }

    if (
        data.status !== undefined &&
        !validStatuses.includes(data.status)
    ) {
        errors.push("Invalid movie status");
    }

    if (
        data.notes !== undefined &&
        (
            typeof data.notes !== "string" ||
            data.notes.length > 1000
        )
    ) {
        errors.push("Notes cannot exceed 1000 characters");
    }

    if (
        data.watchedAt !== undefined &&
        data.watchedAt !== null &&
        Number.isNaN(Date.parse(data.watchedAt))
    ) {
        errors.push("Invalid watched date");
    }

    return errors;
};

export {
    movieValidator,
    updateMovieValidator,
};
