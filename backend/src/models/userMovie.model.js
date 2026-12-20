import mongoose from "mongoose";

const userMovieSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        movie: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Movie",
            required: true,
        },

        watched: {
            type: Boolean,
            default: false,
        },

        personalRating: {
            type: Number,
            min: 0,
            max: 10,
            default: null,
        },

        status: {
            type: String,
            enum: ["watchlist", "watching", "completed", "dropped"],
            default: "watchlist",
        },

        notes: {
            type: String,
            default: "",
            maxlength: 1000,
        },

        watchedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// Prevent the same user from adding the same movie multiple times.
userMovieSchema.index(
    { user: 1, movie: 1 },
    { unique: true }
);

const UserMovie = mongoose.model("UserMovie", userMovieSchema);

export default UserMovie;