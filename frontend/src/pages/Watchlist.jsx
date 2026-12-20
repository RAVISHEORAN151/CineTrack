
import { useMemo } from "react";
import { useSelector } from "react-redux";

import {
  filterMovies,
  sortMovies,
} from "../utils/movieHelpers";

import {
  EmptyState,
  MovieGrid,
  Loader,
} from "../Components";

function Watchlist() {
  const movies = useSelector((state) => state.movies.movies);
  const loading = useSelector((state) => state.movies.loading);
  const error = useSelector((state) => state.movies.error);
  const initialized = useSelector((state) => state.movies.initialized);

  const watchlist = useMemo(
    () =>
      sortMovies(
        filterMovies(movies, "", "unwatched"),
        "newest"
      ),
    [movies]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Heading */}
      <div className="mb-6">
        <h1
          className="text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ color: "var(--accent)" }}
        >
          Watchlist
        </h1>

        <p
          className="mt-1 text-sm font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          Movies you want to watch.
        </p>
      </div>

      {/* Loading */}
      {loading && !initialized ? (
        <div className="flex justify-center py-16">
          <Loader />
        </div>
      ) : error && movies.length === 0 ? (
        <div
          className="rounded-xl border p-5 text-center"
          style={{
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <i className="fa-solid fa-circle-exclamation mb-2 text-xl" />
          <p className="text-sm">{error}</p>
        </div>
      ) : watchlist.length === 0 ? (
        <EmptyState variant="empty-watchlist" />
      ) : (
        <MovieGrid movies={watchlist} />
      )}
    </div>
  );
}

export default Watchlist;
