import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
    {
        tmdbId: {
            type: Number,
            required: true,
            unique: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        overview: {
            type: String,
            default: "",
        },

        posterPath: {
            type: String,
            default: "",
        },

        backdropPath: {
            type: String,
            default: "",
        },

        releaseDate: {
            type: Date,
            default: null,
        },

        genres: {
            type: [String],
            default: [],
        },

        voteAverage: {
            type: Number,
            default: 0,
        },

        runtime: {
            type: Number,
            default: null,
        },

        originalLanguage: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;