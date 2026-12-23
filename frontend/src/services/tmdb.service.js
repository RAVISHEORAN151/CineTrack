import api from "./api.js";

const searchMovies = async (query, page = 1) => {
    const response = await api.get("/tmdb/search", {
        params: { query, page },
    });

    return response.data.data.results || [];
};

const discoverMovies = async (filters, page = 1) => {
    const response = await api.get("/tmdb/discover", {
        params: { ...filters, page },
    });

    return response.data.data.results || [];
};

const getMovieDetails = async (tmdbId) => {
    const response = await api.get(`/tmdb/movie/${tmdbId}`);
    return response.data.data;
};

const getPopularMovies = async (page = 1) => {
    const response = await api.get("/tmdb/popular", {
        params: { page },
    });

    return response.data.data.results || [];
};

const getTrendingMovies = async () => {
    const response = await api.get("/tmdb/trending");
    return response.data.data.results || [];
};

const tmdbService = {
    searchMovies,
    discoverMovies,
    getMovieDetails,
    getPopularMovies,
    getTrendingMovies,
};

export default tmdbService;