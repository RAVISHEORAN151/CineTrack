
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { addMovie, updateMovie } from "../../store/movieSlice";
import { closeAddMovieModel } from "../../store/uiSlice";

import { Input, Button, Textarea, GenrePicker } from "../index";

const emptyValues = {
  title: "",
  genres: [],
  year: "",
  Rating: "",
  posterUrl: "",
  description: "",
  status: "watchlist",
};

function MovieForm() {
  const dispatch = useDispatch();
  const [submitError, setSubmitError] = useState("");

  const editingMovieId = useSelector((state) => state.ui.editingMovieId);
  const draftMovie = useSelector((state) => state.ui.draftMovie);
  const movies = useSelector((state) => state.movies.movies);

  const editingMovie = movies.find(
    (movie) => String(movie.id) === String(editingMovieId)
  ) || null;

  const currentYear = new Date().getFullYear();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: emptyValues,
    mode: "onTouched",
  });

  useEffect(() => {
    const source = editingMovie || draftMovie;

    if (!source) {
      reset(emptyValues);
      return;
    }

    reset({
      title: source.title || "",
      genres: source.genres || [],
      year: source.year || "",
      Rating: source.Rating ?? "",
      posterUrl: source.posterUrl || "",
      description: source.description || "",
      status: source.status || "watchlist",
    });

    setSubmitError("");
  }, [editingMovie, draftMovie, reset]);

  const onSubmit = async (data) => {
    setSubmitError("");

    const watched = data.status === "completed";

    try {
       
if (editingMovie) {
  await dispatch(
    updateMovie({
      id: editingMovie.id,
      data: {
        title: data.title.trim(),
        genres: data.genres || [],
        releaseDate: data.year
          ? `${data.year}-01-01`
          : null,
        overview: data.description || "",
        posterPath: data.posterUrl || "",
        personalRating: Number(data.Rating),
        watched,
        status: data.status,
        notes: editingMovie.notes || "",
      },
    })
  ).unwrap();
}
else {
        const source = draftMovie;

        if (!source?.tmdbId) {
          throw new Error("Please select a movie from Discover first.");
        }

        await dispatch(
          addMovie({
            movie: {
              tmdbId: source.tmdbId,
              title: data.title.trim(),
              overview: data.description || source.description || "",
              posterPath: source.posterPath || "",
              backdropPath: source.backdropPath || "",
              releaseDate: source.releaseDate || null,
              genres: data.genres || [],
              voteAverage: source.voteAverage || 0,
              runtime: source.runtime || null,
              originalLanguage: source.originalLanguage || "",
            },
            status: "watchlist",
            watched: false,
            personalRating: Number(data.Rating),
          })
        ).unwrap();
      }

      reset(emptyValues);
      dispatch(closeAddMovieModel());
    } catch (error) {
      setSubmitError(
        typeof error === "string"
          ? error
          : error?.message || "Unable to save movie."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex max-h-[75dvh] flex-col overflow-hidden"
      style={{
        backgroundColor: "var(--card)",
        color: "var(--text-main)",
      }}
    >
      {/* Single scrollable area */}
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
        <Input
          label="Title"
          placeholder="Inception"
          error={errors.title?.message}
          {...register("title", {
            required: "Title is required",
            validate: (value) =>
              value.trim() !== "" || "Title can't be only spaces",
            maxLength: {
              value: 80,
              message: "Keep the title under 80 characters",
            },
          })}
        />

        <GenrePicker
          register={register}
          error={errors.genres?.message}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            label="Year"
            type="number"
            placeholder="Enter the year"
            error={errors.year?.message}
            {...register("year", {
              required: "Year is required",
              valueAsNumber: true,
              min: { value: 1888, message: "Enter a valid year" },
              max: {
                value: currentYear + 5,
                message: `Year can't be after ${currentYear + 5}`,
              },
              validate: (value) =>
                Number.isInteger(value) || "Enter a whole year",
            })}
          />

          <Input
            label="Rating (0–10)"
            type="number"
            step="0.1"
            min="0"
            max="10"
            placeholder="Enter the rating"
            error={errors.Rating?.message}
            {...register("Rating", {
              required: "Rating is required",
              valueAsNumber: true,
              min: { value: 0, message: "Rating must be at least 0" },
              max: { value: 10, message: "Rating can't be over 10" },
            })}
          />
        </div>

        {editingMovie && (
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Status
            </label>

            <div className="flex flex-wrap gap-4">
              {[
                { value: "watchlist", label: "Want to Watch" },
                { value: "watching", label: "Watching" },
                { value: "completed", label: "Watched" },
                { value: "dropped", label: "Dropped" },
              ].map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="h-4 w-4 accent-[var(--accent)]"
                    {...register("status")}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>
        )}

        <Input
          label="Poster URL"
          placeholder="https://..."
          error={errors.posterUrl?.message}
          {...register("posterUrl", {
            pattern: {
              value: /^https?:\/\/\S+$/i,
              message: "Enter a valid HTTP or HTTPS URL",
            },
          })}
        />

        <Textarea
          label="Description"
          placeholder="Short synopsis..."
          error={errors.description?.message}
          {...register("description", {
            maxLength: {
              value: 500,
              message: "Keep it under 500 characters",
            },
          })}
        />

        {submitError && (
          <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
            {submitError}
          </p>
        )}
      </div>

      {/* Fixed footer buttons */}
      <div
        className="flex shrink-0 justify-end gap-2 border-t p-4"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        <Button
          type="button"
          variant="ghost"
          disabled={isSubmitting}
          onClick={() => dispatch(closeAddMovieModel())}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : editingMovie
              ? "Save Changes"
              : "Add to Watchlist"}
        </Button>
      </div>
    </form>
  );
}

export default MovieForm;
