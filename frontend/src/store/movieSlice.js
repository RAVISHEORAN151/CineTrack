
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api.js";
import { logout } from "./authSlice";

const initialState = {
    movies: [],
    loading: false,
    error: null,
    initialized: false,
};

const getErrorMessage = (error) =>
    error.response?.data?.message ||
    error.message ||
    "Something went wrong.";

const getImageUrl = (path, size) => {
    if (!path) return "";

    if (path.startsWith("http")) {
        return path;
    }

    return `https://image.tmdb.org/t/p/${size}${path}`;
};

const normalizeMovie = (item) => {
    const movie = item.movie || {};

    return {
        id: item._id,
        tmdbId: movie.tmdbId,
        title: movie.title || "",
        description: movie.overview || "",
        year: movie.releaseDate
            ? new Date(movie.releaseDate).getUTCFullYear()
            : "",
        genres: movie.genres || [],
        posterUrl: getImageUrl(movie.posterPath, "w500"),
        backdropUrl: getImageUrl(movie.backdropPath, "w780"),
        Rating: item.personalRating ?? movie.voteAverage ?? 0,
        voteAverage: movie.voteAverage ?? 0,
        runtime: movie.runtime ?? null,
        originalLanguage: movie.originalLanguage || "",
        watched: Boolean(item.watched),
        status: item.status || "watchlist",
        notes: item.notes || "",
        watchedAt: item.watchedAt || null,
        createdAt: item.createdAt,
    };
};

// Fetch logged-in user's movies
export const fetchMyMovies = createAsyncThunk(
    "movies/fetchMyMovies",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/movies");
            return (response.data.data || []).map(normalizeMovie);
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

// Add a movie
export const addMovie = createAsyncThunk(
    "movies/addMovie",
    async (movieData, { rejectWithValue }) => {
        try {
            const response = await api.post("/movies", movieData);
            return normalizeMovie(response.data.data);
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

// Update a movie
export const updateMovie = createAsyncThunk(
    "movies/updateMovie",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await api.patch(`/movies/${id}`, data);
            return normalizeMovie(response.data.data);
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

// Delete a movie
export const deleteMovie = createAsyncThunk(
    "movies/deleteMovie",
    async (id, { rejectWithValue }) => {
        try {
            await api.delete(`/movies/${id}`);
            return id;
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

// Toggle watched status
export const togglewatched = createAsyncThunk(
    "movies/togglewatched",
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.patch(`/movies/${id}/watched`);
            return normalizeMovie(response.data.data);
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

const movieSlice = createSlice({
    name: "movies",
    initialState,

    reducers: {
        clearMovies: (state) => {
            state.movies = [];
            state.error = null;
            state.initialized = false;
        },

        clearMovieError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder
            // Fetch movies
            .addCase(fetchMyMovies.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMyMovies.fulfilled, (state, action) => {
                state.loading = false;
                state.movies = action.payload;
                state.initialized = true;
            })
            .addCase(fetchMyMovies.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.initialized = true;
            })

            // Add movie
            .addCase(addMovie.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addMovie.fulfilled, (state, action) => {
                state.loading = false;
                state.movies.unshift(action.payload);
            })
            .addCase(addMovie.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Update movie
            .addCase(updateMovie.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateMovie.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.movies.findIndex(
                    (movie) => movie.id === action.payload.id
                );

                if (index !== -1) {
                    state.movies[index] = action.payload;
                }
            })
            .addCase(updateMovie.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Delete movie
            .addCase(deleteMovie.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteMovie.fulfilled, (state, action) => {
                state.loading = false;
                state.movies = state.movies.filter(
                    (movie) => movie.id !== action.payload
                );
            })
            .addCase(deleteMovie.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Toggle watched
            .addCase(togglewatched.pending, (state) => {
                state.error = null;
            })
            .addCase(togglewatched.fulfilled, (state, action) => {
                const index = state.movies.findIndex(
                    (movie) => movie.id === action.payload.id
                );

                if (index !== -1) {
                    state.movies[index] = action.payload;
                }
            })
            .addCase(togglewatched.rejected, (state, action) => {
                state.error = action.payload;
            })

            // Logout
            .addCase(logout, (state) => {
                state.movies = [];
                state.loading = false;
                state.error = null;
                state.initialized = false;
            });
    },
});

export const { clearMovies, clearMovieError } = movieSlice.actions;

export default movieSlice.reducer;
