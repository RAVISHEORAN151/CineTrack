import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Input, Button, Loader, EmptyState } from "../Components";
import MovieFilters, { EMPTY_FILTERS } from "../Components/MovieFilters/MovieFilters";
import tmdbService from "../services/tmdb.service.js";
import { addMovie } from "../store/movieSlice";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

// Title search cannot filter on TMDB's side, so filter its results here.
const matchesFilters = (movie, { genre, rating, language, decade }) => {
    const year = Number(movie.release_date?.slice(0, 4));

    return (
        (!genre || movie.genre_ids?.includes(Number(genre))) &&
        (!rating || movie.vote_average >= Number(rating)) &&
        (!language || movie.original_language === language) &&
        (!decade || (year >= Number(decade) && year < Number(decade) + 10))
    );
};

function Discover() {
    const dispatch = useDispatch();

    const owned = useSelector((state) => state.movies.movies);

    const [q, setQ] = useState("");
    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [addingId, setAddingId] = useState(null);
    const [error, setError] = useState("");

    const name = q.trim();
    const searchingByName = name.length >= 3;
    const active = searchingByName || Object.values(filters).some(Boolean);

    useEffect(() => {
        if (!active) {
            setResults([]);
            setError("");
            setLoading(false);
            return;
        }

        let cancelled = false;

        setLoading(true);

        const timer = setTimeout(async () => {
            try {
                const found = searchingByName
                    ? (await tmdbService.searchMovies(name)).filter((movie) =>
                          matchesFilters(movie, filters)
                      )
                    : await tmdbService.discoverMovies(filters);

                if (!cancelled) {
                    setResults(found);
                    setError("");
                }
            } catch (error) {
                if (!cancelled) {
                    setError(
                        error.response?.data?.message ||
                        error.message ||
                        "Unable to search movies."
                    );
                    setResults([]);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }, 400);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [name, filters]);

    const add = async (movie) => {
        try {
            setAddingId(movie.id);
            setError("");

            const fullMovie = await tmdbService.getMovieDetails(movie.id);

            await dispatch(
                addMovie({
                    movie: {
                        tmdbId: fullMovie.id,
                        title: fullMovie.title,
                        overview: fullMovie.overview || "",
                        posterPath: fullMovie.poster_path || "",
                        backdropPath: fullMovie.backdrop_path || "",
                        releaseDate: fullMovie.release_date || null,
                        genres: (fullMovie.genres || []).map(
                            (genre) => genre.name
                        ),
                        voteAverage: fullMovie.vote_average || 0,
                        runtime: fullMovie.runtime || null,
                        originalLanguage: fullMovie.original_language || "",
                    },
                    status: "watchlist",
                    watched: false,
                })
            ).unwrap();
        } catch (error) {
            setError(
                typeof error === "string"
                    ? error
                    : error.response?.data?.message ||
                      error.message ||
                      "Unable to add movie."
            );
        } finally {
            setAddingId(null);
        }
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">

            {/* Heading */}
            <div className="mb-6">
                <h1
                    className="text-2xl font-bold tracking-tight sm:text-3xl"
                    style={{ color: "var(--accent)" }}
                >
                    Discover Movies
                </h1>

                <p
                    className="mt-2 text-sm leading-6"
                    style={{ color: "var(--text-secondary)" }}
                >
                    Search movies and add your favourites to your collection.
                </p>
            </div>

            {/* Search */}
            <div
                className="rounded-xl border p-4 sm:p-5"
                style={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                }}
            >
                <label
                    className="mb-2 block text-sm font-semibold"
                    style={{ color: "var(--text-main)" }}
                >
                    Search movie titles
                </label>

                <Input
                    type="search"
                    placeholder="Enter at least 3 letters..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />

                <p
                    className="mt-2 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                >
                    Search by name, or leave it empty and use the filters.
                </p>

                <MovieFilters
                    filters={filters}
                    onChange={setFilters}
                    searchingByName={searchingByName}
                />
            </div>

            {/* Error */}
            {error && (
                <div
                    className="mt-4 rounded-lg border px-4 py-3 text-sm"
                    style={{
                        backgroundColor: "rgba(239,68,68,0.08)",
                        borderColor: "rgba(239,68,68,0.25)",
                        color: "#DC5252",
                    }}
                >
                    {error}
                </div>
            )}

            {/* Loading */}
            {loading && (
                <div className="py-12">
                    <Loader label="Searching movies..." />
                </div>
            )}

            {/* Empty results */}
            {!loading && !error && active && results.length === 0 && (
                <div className="mt-6">
                    <EmptyState variant="no-results" />
                </div>
            )}

            {/* Initial message */}
            {!loading && !active && (
                <div
                    className="mt-6 rounded-xl border border-dashed px-4 py-12 text-center"
                    style={{ borderColor: "var(--border)" }}
                >
                    <i
                        className="fa-solid fa-film text-3xl"
                        style={{ color: "var(--accent)" }}
                    />

                    <p
                        className="mt-3 text-sm font-semibold"
                        style={{ color: "var(--text-main)" }}
                    >
                        Find your next favourite movie
                    </p>

                    <p
                        className="mt-1 text-sm"
                        style={{ color: "var(--text-secondary)" }}
                    >
                        Type at least 3 letters or choose a filter.
                    </p>
                </div>
            )}

            {/* Movie Results */}
            {!loading && results.length > 0 && (
                <div className="mt-8">
                    <div className="mb-4 flex items-center justify-between">
                        <h2
                            className="text-base font-semibold"
                            style={{ color: "var(--text-main)" }}
                        >
                            Search Results
                        </h2>

                        <span
                            className="text-xs font-medium"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            {results.length} movies found
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {results.map((movie) => {
                            const added = owned.some(
                                (item) => Number(item.tmdbId) === Number(movie.id)
                            );

                            const posterUrl = movie.poster_path
                                ? `${IMAGE_BASE}${movie.poster_path}`
                                : "";

                            const year = movie.release_date
                                ? movie.release_date.slice(0, 4)
                                : "";

                            return (
                                <div
                                    key={movie.id}
                                    className="group overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                                    style={{
                                        backgroundColor: "var(--card)",
                                        borderColor: "var(--border)",
                                    }}
                                >
                                    {/* Poster */}
                                    <div
                                        className="relative aspect-[2/3] overflow-hidden"
                                        style={{ backgroundColor: "var(--secondary)" }}
                                    >
                                        {posterUrl ? (
                                            <img
                                                src={posterUrl}
                                                alt={movie.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full flex-col items-center justify-center gap-2">
                                                <i
                                                    className="fa-solid fa-film text-3xl"
                                                    style={{ color: "var(--text-secondary)" }}
                                                />

                                                <span
                                                    className="text-xs"
                                                    style={{ color: "var(--text-secondary)" }}
                                                >
                                                    No poster
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Details */}
                                    <div className="flex flex-col gap-2 p-3">
                                        <h3
                                            className="truncate text-sm font-semibold"
                                            style={{ color: "var(--text-main)" }}
                                            title={movie.title}
                                        >
                                            {movie.title}
                                        </h3>

                                        <p
                                            className="text-xs font-medium"
                                            style={{ color: "var(--text-secondary)" }}
                                        >
                                            {year || "Year unavailable"}
                                        </p>

                                        <Button
                                            type="button"
                                            className="mt-1 w-full"
                                            variant={added ? "secondary" : "primary"}
                                            disabled={added || addingId === movie.id}
                                            onClick={() => add(movie)}
                                        >
                                            {added ? (
                                                <>
                                                    <i className="fa-solid fa-check text-xs" />
                                                    In your list
                                                </>
                                            ) : addingId === movie.id ? (
                                                "Loading..."
                                            ) : (
                                                <>
                                                    <i className="fa-solid fa-plus text-xs" />
                                                    Add movie
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Discover;