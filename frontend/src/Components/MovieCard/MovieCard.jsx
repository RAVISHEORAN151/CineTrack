
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import { Button, RatingBadge, StatusBadge } from "../index";
import {
  openDeleteConfirm,
  openEditMovieModel,
} from "../../store/uiSlice";
import { togglewatched } from "../../store/movieSlice";

function MovieCard({ movie }) {
  const dispatch = useDispatch();

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      {/* Poster */}
      <Link
        to={`/movie/${movie.id}`}
        className="relative block aspect-[16/10] overflow-hidden"
        style={{ background: "var(--secondary)" }}
      >
        {movie.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={`${movie.title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full items-center justify-center text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            No Poster Available
          </div>
        )}

        {/* Status label */}
        <div className="absolute left-3 top-3">
          <StatusBadge watched={movie.watched} />
        </div>
      </Link>

      {/* Movie information */}
      <div className="flex flex-1 flex-col gap-4 p-4">

        {/* Title and year */}
        <div>
          <Link to={`/movie/${movie.id}`}>
            <h3
              className="truncate text-base font-bold transition-colors group-hover:text-[var(--accent)]"
              style={{ color: "var(--text-main)" }}
              title={movie.title}
            >
              {movie.title}
            </h3>
          </Link>

          <p
            className="mt-1 text-xs font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            {movie.year || "Year not available"}
          </p>
        </div>

        {/* Genres */}
        <div className="flex min-h-6 flex-wrap gap-1.5">
          {(movie.genres ?? []).slice(0, 3).map((genre) => (
            <span
              key={genre}
              className="rounded-md px-2 py-1 text-[11px] font-medium"
              style={{
                color: "var(--accent)",
                background: "var(--accent-soft)",
              }}
            >
              {genre}
            </span>
          ))}
          {(movie.genres ?? []).length > 3 && (
            <span
              className="rounded-md px-2 py-1 text-[11px]"
              style={{
                color: "var(--text-secondary)",
                background: "var(--secondary)",
              }}
            >
              +{movie.genres.length - 3}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center">
          <RatingBadge rating={movie.Rating} />
        </div>

        {/* Actions */}
        <div className="mt-auto space-y-2.5 border-t pt-3"
          style={{ borderColor: "var(--border)" }}
        >
          <Link
            to={`/movie/${movie.id}`}
            className="flex w-full items-center justify-center rounded-lg px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            style={{ background: "var(--accent)" }}
          >
            View Details
          </Link>

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => dispatch(openEditMovieModel(movie.id))}
            >
              Edit
            </Button>

            <Button
              type="button"
              variant="danger"
              className="w-full"
              onClick={() => dispatch(openDeleteConfirm(movie.id))}
            >
              Delete
            </Button>
          </div>

          <Button
            type="button"
            variant="secondary"
            className="w-full"
            onClick={() => dispatch(togglewatched(movie.id))}
          >
            {movie.watched ? "Mark as Unwatched" : "Mark as Watched"}
          </Button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
