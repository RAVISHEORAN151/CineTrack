
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  StatsSection,
  MovieGrid,
  EmptyState,
  Loader,
} from "../Components";

import {
  CalculateStats,
  getRecentMovies,
} from "../utils/movieHelpers";

function Home() {
  const movies = useSelector((state) => state.movies.movies);
  const loading = useSelector((state) => state.movies.loading);
  const error = useSelector((state) => state.movies.error);
  const initialized = useSelector((state) => state.movies.initialized);

  const stats = CalculateStats(movies);
  const recentMovies = getRecentMovies(movies, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">

      {/* Hero Section */}
      <section
        className="relative overflow-hidden rounded-2xl border p-6 sm:p-9"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        {/* Decorative Background */}
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl opacity-30"
          style={{ backgroundColor: "var(--accent-soft)" }}
        />

        <div className="relative max-w-2xl">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent)",
            }}
          >
            <i className="fa-solid fa-film" />
            YOUR PERSONAL MOVIE COLLECTION
          </div>

          <h1
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            style={{ color: "var(--text-main)" }}
          >
            Welcome to{" "}
            <span style={{ color: "var(--accent)" }}>
              CineTrack
            </span>
          </h1>

          <p
            className="mt-4 max-w-xl text-sm leading-7 sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Search, watch, and remember. Keep track of every movie
            you want to see and every one you've finished.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/movies"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
              style={{
                backgroundColor: "var(--accent)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  "var(--accent-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  "var(--accent)";
              }}
            >
              <i className="fa-solid fa-magnifying-glass text-xs" />
              Explore Movies
              <i className="fa-solid fa-arrow-right text-xs" />
            </Link>

            <Link
              to="/watchlist"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition hover:bg-[var(--accent-soft)]"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-main)",
              }}
            >
              <i className="fa-solid fa-bookmark text-xs" />
              My Watchlist
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="mt-7">
        <StatsSection stats={stats} />
      </section>

      {/* Recently Added */}
      <section className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              className="text-xl font-bold tracking-tight"
              style={{ color: "var(--text-main)" }}
            >
              Recently Added
            </h2>

            <p
              className="mt-1 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Your latest additions to the collection.
            </p>
          </div>

          <Link
            to="/movies"
            className="inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3"
            style={{ color: "var(--accent)" }}
          >
            View All
            <i className="fa-solid fa-arrow-right text-xs" />
          </Link>
        </div>

        {/* Loading */}
        {loading && !initialized ? (
          <div className="flex justify-center py-12">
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
        ) : recentMovies.length === 0 ? (
          <EmptyState variant="no-movies" />
        ) : (
          <MovieGrid movies={recentMovies} />
        )}
      </section>
    </div>
  );
}

export default Home;
