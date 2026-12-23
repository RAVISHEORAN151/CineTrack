
import env from "../config/env.js";
import ApiError from "../utils/ApiError.js";

const tmdbRequest = async (endpoint) => {
    try {
        const response = await fetch(
            `${env.TMDB_BASE_URL}${endpoint}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${env.TMDB_ACCESS_TOKEN}`,
                    Accept: "application/json",
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("TMDB HTTP ERROR:", response.status, data);

            throw new ApiError(
                response.status,
                data.status_message || "Failed to fetch data from TMDB."
            );
        }

        return data;

    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }

        console.error("TMDB CONNECTION ERROR:", error);
        console.error("UNDERLYING CAUSE:", error.cause);

        throw new ApiError(
            502,
            "Unable to connect to TMDB."
        );
    }
};

const searchMovies = async (query, page = 1) => {
    if (!query || !query.trim()) {
        throw new ApiError(400, "Search query is required.");
    }

    const data = await tmdbRequest(
        `/search/movie?query=${encodeURIComponent(query.trim())}&page=${Number(page) || 1}`
    );

    return data;
};

const getMovieDetails = async (tmdbId) => {
    if (!/^\d+$/.test(String(tmdbId))) {
        throw new ApiError(400, "Invalid TMDB movie ID.");
    }

    return tmdbRequest(`/movie/${tmdbId}`);
};

const getPopularMovies = async (page = 1) => {
    return tmdbRequest(
        `/movie/popular?page=${Number(page) || 1}`
    );
};

const getTrendingMovies = async () => {
    return tmdbRequest("/trending/movie/week");
};

const getMovieGenres = async () => {
    const data = await tmdbRequest("/genre/movie/list");
    return data.genres;
};

const discoverMovies = async ({ genre, rating, country, language, decade, page } = {}) => {
    const params = new URLSearchParams({
        sort_by: "popularity.desc",
        include_adult: "false",
        page: String(Number(page) || 1),
    });

    if (genre) params.set("with_genres", genre);
    if (country) params.set("with_origin_country", country);
    if (language) params.set("with_original_language", language);

    if (rating) {
        params.set("vote_average.gte", rating);
        params.set("vote_count.gte", "50");
    }

    if (decade) {
        params.set("primary_release_date.gte", `${decade}-01-01`);
        params.set("primary_release_date.lte", `${Number(decade) + 9}-12-31`);
    }

    return tmdbRequest(`/discover/movie?${params}`);
};

export {
    searchMovies,
    getMovieDetails,
    getPopularMovies,
    getTrendingMovies,
    getMovieGenres,
    discoverMovies
};
