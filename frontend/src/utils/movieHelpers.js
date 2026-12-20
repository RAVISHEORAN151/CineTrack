export function filterMovies(movies, searchText, statusFilter) {
  const query = searchText.trim().toLowerCase();

  return movies.filter((movie) => {
    const matchesSearch =
      query === "" ||
      movie.title?.toLowerCase().includes(query) ||
      movie.genres?.some((genre) =>
        genre.toLowerCase().includes(query)
      );

    const isWatched = Boolean(movie.watched);

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "watched" && isWatched) ||
      (
        ["unwatched", "watchlist", "want-to-watch"].includes(statusFilter) &&
        !isWatched
      );

    return matchesSearch && matchesStatus;
  });
}

export function sortMovies(movies, sortBy) {
  const copy = [...movies];

  switch (sortBy) {
    case "title":
      return copy.sort((a, b) =>
        (a.title || "").localeCompare(b.title || "")
      );

    case "year":
      return copy.sort(
        (a, b) => (b.year || 0) - (a.year || 0)
      );

    case "rating":
      return copy.sort(
        (a, b) => (Number(b.Rating) || 0) - (Number(a.Rating) || 0)
      );

    default:
      return copy.sort(
        (a, b) =>
          new Date(b.createdAt ?? 0) -
          new Date(a.createdAt ?? 0)
      );
  }
}

export function CalculateStats(movies) {
  const totalMovies = movies.length;

  const watchedMovies = movies.filter(
    (movie) => movie.watched
  ).length;

  const wantToWatchMovies = totalMovies - watchedMovies;

  const ratedMovies = movies.filter(
    (movie) => Number(movie.Rating) > 0
  );

  const averageRating =
    ratedMovies.length === 0
      ? 0
      : ratedMovies.reduce(
          (sum, movie) => sum + Number(movie.Rating),
          0
        ) / ratedMovies.length;

  return {
    totalMovies,
    watchedMovies,
    wantToWatchMovies,
    averageRating: Number(averageRating.toFixed(1)),
  };
}

export function getRecentMovies(movies, count = 4) {
  return [...movies]
    .sort(
      (a, b) =>
        new Date(b.createdAt ?? 0) -
        new Date(a.createdAt ?? 0)
    )
    .slice(0, count);
}