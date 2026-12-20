import React from "react";
import { MovieCard } from "../index";

function MovieGrid({ movies = [], className = "" }) {
  return (
    <div
      className={`grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 ${className}`}
    >
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieGrid;