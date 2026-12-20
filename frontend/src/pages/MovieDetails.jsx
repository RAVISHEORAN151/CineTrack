
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import { togglewatched } from "../store/movieSlice";
import { openDeleteConfirm } from "../store/uiSlice";

import { Button, Loader } from "../Components";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const movies = useSelector((state) => state.movies.movies);
  const loading = useSelector((state) => state.movies.loading);
  const initialized = useSelector((state) => state.movies.initialized);

  const movie = movies.find(
    (m) => String(m.id) === String(id)
  );

  const handleToggleWatched = async () => {
    try {
      await dispatch(togglewatched(movie.id)).unwrap();
    } catch (error) {
      window.alert(
        error?.message || "Unable to update movie status."
      );
    }
  };

  if (loading && !initialized) {
    return (
      <div className="flex justify-center py-24">
        <Loader />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-24 text-center">
        <p
          className="text-lg font-semibold"
          style={{ color: "var(--text-main)" }}
        >
          Movie not found
        </p>

        <p
          className="mt-1 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          It may have been deleted, or the link is wrong.
        </p>

        <Button
          type="button"
          className="mt-4"
          onClick={() => navigate("/movies")}
        >
          Back to movies
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Button
        type="button"
        variant="ghost"
        className="mb-6 font-semibold"
        onClick={() => navigate("/movies")}
      >
        <i className="fa-solid fa-arrow-left text-sm" />
        Back to movies
      </Button>

      <div
        className="overflow-hidden rounded-2xl border shadow-sm"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex flex-col md:flex-row">
          {/* Movie Poster */}
          <div
            className="w-full shrink-0 md:w-72 md:self-stretch lg:w-80"
            style={{ backgroundColor: "var(--secondary)" }}
          >
            {movie.posterUrl ? (
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="block h-auto w-full md:h-full md:object-cover"
              />
            ) : (
              <div
                className="flex aspect-[2/3] items-center justify-center text-sm font-medium md:h-full"
                style={{ color: "var(--text-secondary)" }}
              >
                No poster available
              </div>
            )}
          </div>

          {/* Movie Information */}
          <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-7">
            {/* Title and Status */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <h1
                  className="break-words text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
                  style={{ color: "var(--text-main)" }}
                >
                  {movie.title}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {movie.year && (
                    <span
                      className="text-sm font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {movie.year}
                    </span>
                  )}

                  {(movie.genres ?? []).map((genre) => (
                    <span
                      key={genre}
                      className="inline-flex rounded-full border px-3 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                        borderColor: "var(--border)",
                      }}
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>

              <span
                className="shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: movie.watched
                    ? "rgba(34,197,94,0.12)"
                    : "rgba(245,158,11,0.12)",
                  color: movie.watched ? "#16A34A" : "#D97706",
                }}
              >
                {movie.watched ? "Watched" : "Not watched"}
              </span>
            </div>

            {/* Rating and Movie Status */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div
                className="flex items-center gap-2 rounded-lg border px-3 py-2"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  borderColor: "var(--border)",
                }}
              >
                <span
                  className="text-base"
                  style={{ color: "var(--accent)" }}
                >
                  ★
                </span>

                <span
                  className="text-sm font-bold tabular-nums"
                  style={{ color: "var(--text-main)" }}
                >
                  {movie.Rating ? movie.Rating : "—"}/10
                </span>
              </div>

              {movie.status && (
                <span
                  className="rounded-lg border px-3 py-2 text-xs font-semibold capitalize"
                  style={{
                    backgroundColor: "var(--secondary)",
                    color: "var(--text-secondary)",
                    borderColor: "var(--border)",
                  }}
                >
                  {movie.status}
                </span>
              )}
            </div>

            {/* Description */}
            <div
              className="mt-6 rounded-xl border p-4 sm:p-5"
              style={{
                backgroundColor: "var(--secondary)",
                borderColor: "var(--border)",
              }}
            >
              <h2
                className="text-base font-semibold tracking-tight"
                style={{ color: "var(--text-main)" }}
              >
                Description
              </h2>

              <p
                className="mt-2 text-sm font-normal leading-7 sm:text-base"
                style={{ color: "var(--text-secondary)" }}
              >
                {movie.description || "No description available."}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <Button
                type="button"
                variant={movie.watched ? "secondary" : "primary"}
                onClick={handleToggleWatched}
              >
                <i
                  className={`fa-solid ${
                    movie.watched ? "fa-rotate-left" : "fa-check"
                  } text-xs`}
                />

                {movie.watched
                  ? "Mark as Unwatched"
                  : "Mark as Watched"}
              </Button>

              <Button
                type="button"
                variant="danger"
                onClick={() => dispatch(openDeleteConfirm(movie.id))}
              >
                <i className="fa-solid fa-trash text-xs" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
