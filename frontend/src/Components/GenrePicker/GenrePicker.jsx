
import React from "react";
import { SORT_GENRE as GENRES } from "../../utils/constants";

function GenrePicker({ register, error }) {
  return (
    <fieldset className="w-full">
      <legend
        className="mb-2 text-sm font-medium"
        style={{ color: "var(--text-main)" }}
      >
        Genres
      </legend>

      <div className="flex flex-wrap gap-2">
        {GENRES.map((genre) => (
          <label key={genre.value} className="cursor-pointer">
            <input
              type="checkbox"
              value={genre.value}
              className="peer sr-only"
              {...register("genres", {
                validate: (value) =>
                  (Array.isArray(value) && value.length > 0) ||
                  "Pick at least one genre",
              })}
            />

            <span
              className="inline-flex rounded-lg border px-3 py-1.5 text-sm transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent)]"
              style={{
                backgroundColor: "var(--bg-secondary)",
                color: "var(--text-secondary)",
                borderColor: "var(--border)",
              }}
            >
              {genre.label}
            </span>

            <style>{`
              input:checked + span {
                background-color: var(--accent-soft) !important;
                color: var(--accent) !important;
                border-color: var(--accent) !important;
              }
            `}</style>
          </label>
        ))}
      </div>

      {error && (
        <p
          className="mt-2 text-xs"
          style={{ color: "var(--danger)" }}
          role="alert"
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default GenrePicker;
