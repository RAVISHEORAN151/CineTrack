
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { StatsSection } from "../Components";
import { CalculateStats } from "../utils/movieHelpers";

const card = {
  backgroundColor: "var(--card)",
  borderColor: "var(--border)",
};

function progressMessage(pct, total) {
  if (total === 0) return "Add your first movie to get started.";
  if (pct === 100) return "Everything watched. Time to add more!";
  if (pct >= 75) return "Almost there, just a few left.";
  if (pct >= 50) return "Past halfway, nice pace.";
  if (pct > 0) return "Good start, keep it going.";
  return "Nothing watched yet. Pick one tonight.";
}

function Profile() {
  const user = useSelector((state) => state.auth.user);
  const movies = useSelector((state) => state.movies.movies);

  const stats = CalculateStats(movies);

  const pct = stats.totalMovies
    ? Math.round(
        (stats.watchedMovies / stats.totalMovies) * 100
      )
    : 0;

  const topGenres = useMemo(() => {
    const counts = {};

    movies.forEach((movie) => {
      (movie.genres ?? []).forEach((genre) => {
        counts[genre] = (counts[genre] || 0) + 1;
      });
    });

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [movies]);

  const maxGenre = topGenres[0]?.[1] ?? 1;

  if (!user) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <p style={{ color: "var(--text-secondary)" }}>
          Unable to load your profile. Please log in again.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Identity */}
      <section
        className="overflow-hidden rounded-2xl border"
        style={card}
      >
        <div
          className="h-24 sm:h-28"
          style={{
            background:
              "linear-gradient(120deg, var(--accent-soft), transparent 70%)",
          }}
        />

        <div className="px-5 pb-6 sm:px-7">
          <div className="-mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name || "Profile"}
                  className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-4 sm:h-24 sm:w-24"
                  style={{ "--tw-ring-color": "var(--card)" }}
                />
              ) : (
                <div
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-3xl font-bold text-white ring-4 sm:h-24 sm:w-24"
                  style={{
                    backgroundColor: "var(--accent)",
                    "--tw-ring-color": "var(--card)",
                  }}
                >
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
              )}

              <div className="min-w-0 pb-1">
                <h1
                  className="truncate text-xl font-bold tracking-tight sm:text-2xl"
                  style={{ color: "var(--text-main)" }}
                >
                  {user.name}
                </h1>

                <p
                  className="truncate text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {user.email}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Link
                to="/discover"
                className="inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ backgroundColor: "var(--accent)" }}
              >
                + Find movie
              </Link>

              <Link
                to="/settings"
                className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium transition hover:opacity-80"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-main)",
                }}
              >
                Edit profile
              </Link>
            </div>
          </div>

          <p
            className="mt-5 whitespace-pre-wrap text-sm leading-7"
            style={{ color: "var(--text-secondary)" }}
          >
            {user.bio || "No bio yet. Add one in Settings."}
          </p>
        </div>
      </section>

      {/* Stats */}
      <StatsSection stats={stats} />

      {/* Progress + Genres */}
      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        {/* Watching Progress */}
        <section
          className="rounded-2xl border p-5 sm:p-6"
          style={card}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2
                className="text-base font-semibold"
                style={{ color: "var(--text-main)" }}
              >
                Watching progress
              </h2>

              <p
                className="mt-1 text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                {progressMessage(pct, stats.totalMovies)}
              </p>
            </div>

            <span
              className="text-2xl font-bold tabular-nums"
              style={{ color: "var(--accent)" }}
            >
              {pct}%
            </span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-5 h-3 overflow-hidden rounded-full"
            style={{ backgroundColor: "var(--secondary)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${pct}%`,
                backgroundColor: "var(--accent)",
              }}
            />
          </div>

          <div
            className="mt-3 flex justify-between text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            <span>{stats.watchedMovies} watched</span>
            <span>{stats.wantToWatchMovies} to go</span>
          </div>
        </section>

        {/* Top Genres */}
        <section
          className="rounded-2xl border p-5 sm:p-6"
          style={card}
        >
          <h2
            className="text-base font-semibold"
            style={{ color: "var(--text-main)" }}
          >
            Top genres
          </h2>

          {topGenres.length === 0 ? (
            <p
              className="mt-3 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Add movies with genres to see your taste.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {topGenres.map(([genre, count]) => (
                <li key={genre}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span style={{ color: "var(--text-main)" }}>
                      {genre}
                    </span>

                    <span
                      className="tabular-nums"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {count}
                    </span>
                  </div>

                  <div
                    className="h-2 overflow-hidden rounded-full"
                    style={{ backgroundColor: "var(--secondary)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${(count / maxGenre) * 100}%`,
                        backgroundColor: "var(--accent)",
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default Profile;
