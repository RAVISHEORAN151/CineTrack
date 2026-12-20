
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";

import {
  MovieGrid,
  SearchBar,
  FilterBar,
  SortSelect,
  EmptyState,
  Loader,
} from "../Components";

import {
  filterMovies,
  sortMovies,
} from "../utils/movieHelpers";

function Movies() {
  const movies = useSelector((state) => state.movies.movies);
  const loading = useSelector((state) => state.movies.loading);
  const error = useSelector((state) => state.movies.error);
  const initialized = useSelector((state) => state.movies.initialized);

  const [searchText, setSearchText] = useState("");
  const [filterValue, setFilterValue] = useState("all");
  const [sortValue, setSortValue] = useState("newest");

  const visibleMovies = useMemo(
    () =>
      sortMovies(
        filterMovies(movies, searchText, filterValue),
        sortValue
      ),
    [movies, searchText, filterValue, sortValue]
  );

  const heading =
    filterValue === "all"
      ? "ALL MOVIES"
      : filterValue === "watched"
        ? "WATCHED MOVIES"
        : "WANT TO WATCH";

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4">
      {/* Heading */}
      <h1
        className="text-2xl font-bold tracking-tight sm:text-3xl"
        style={{ color: "var(--accent)" }}
      >
        {heading}
      </h1>

      {/* Search */}
      <div className="mt-5 flex flex-col items-center gap-3">
        <div className="w-full">
          <SearchBar
            value={searchText}
            onChange={setSearchText}
          />
        </div>

        {/* Filters and Sorting */}
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <FilterBar
            value={filterValue}
            onChange={setFilterValue}
          />

          <div className="ml-auto w-full sm:w-52">
            <SortSelect
              value={sortValue}
              onChange={setSortValue}
            />
          </div>
        </div>
      </div>

      {/* Movie Collection */}
      <div className="mt-6">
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
        ) : movies.length === 0 ? (
          <EmptyState variant="no-movies" />
        ) : visibleMovies.length === 0 ? (
          <EmptyState variant="no-results" />
        ) : (
          <MovieGrid
            className="pb-16"
            movies={visibleMovies}
          />
        )}
      </div>
    </div>
  );
}

export default Movies;
