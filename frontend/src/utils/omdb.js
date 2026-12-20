const KEY = import.meta.env.VITE_OMDB_KEY;
const BASE = "https://www.omdbapi.com/";

async function call(params) {
  if (!KEY) {
    throw new Error("Missing VITE_OMDB_KEY in .env (restart the dev server after adding it).");
  }
  const res = await fetch(`${BASE}?apikey=${KEY}&${params}`);
  if (!res.ok) throw new Error(`OMDb request failed (${res.status})`);
  return res.json();
}

export async function searchMovies(query, page = 1) {
  const data = await call(`s=${encodeURIComponent(query)}&type=movie&page=${page}`);

  if (data.Response === "False") {
    if (data.Error === "Movie not found!" || data.Error === "Too many results.") return [];
    throw new Error(data.Error || "Search failed");
  }

  return data.Search.map((m) => ({
    imdbId: m.imdbID,
    title: m.Title,
    year: parseInt(m.Year, 10) || "",
    posterUrl: m.Poster !== "N/A" ? m.Poster : "",
  }));
}

export async function getMovieDetails(imdbId) {
  const m = await call(`i=${imdbId}&plot=short`);
  if (m.Response === "False") throw new Error(m.Error || "Movie not found");

  return {
    imdbId: m.imdbID,
    title: m.Title,
    year: parseInt(m.Year, 10) || "",
    genres: m.Genre && m.Genre !== "N/A" ? m.Genre.split(", ") : [],
    description: m.Plot && m.Plot !== "N/A" ? m.Plot : "",
    posterUrl: m.Poster !== "N/A" ? m.Poster : "",
    Rating: Number(m.imdbRating) || 0, // capital R, same as the rest of the app
  };
}