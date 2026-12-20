import React from "react";
import { Input } from "../index.js";

function SearchBar({ value, onChange }) {
  return (
    <div className="w-full">
      <div className="relative flex w-full items-center">
        <i
          className="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 text-sm"
          style={{ color: "var(--accent)" }}
        />

        <Input
          type="search"
          placeholder="Search movies by title or genre..."
          aria-label="Search movies"
          value={value}
          onChange={(e) => onChange(e.target.value.toLowerCase())}
          className="movie-search w-full rounded-xl py-3 pl-11 pr-11 text-sm shadow-sm"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-md hover:bg-[var(--hover)]"
            style={{ color: "var(--text-secondary)" }}
          >
            <i className="fa-solid fa-xmark text-sm" />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;