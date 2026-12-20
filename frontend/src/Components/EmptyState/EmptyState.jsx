import React from "react";

const CONTENT = {
  "no-movies": {
    icon: "fa-film",
    title: "No movies yet",
    text: "Search for a movie and add it to your collection.",
  },

  "no-results": {
    icon: "fa-magnifying-glass",
    title: "No matching movies",
    text: "Try a different search or change the filter.",
  },

  "empty-watchlist": {
    icon: "fa-bookmark",
    title: "Your watchlist is empty",
    text: "Movies you want to watch will appear here.",
  },
};

function EmptyState({ variant = "no-movies" }) {
  const content = CONTENT[variant] || CONTENT["no-movies"];

  return (
    <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{
          background: "var(--accent-soft)",
          color: "var(--accent)",
        }}
      >
        <i className={`fa-solid ${content.icon} text-xl`} />
      </div>

      <h3
        className="text-lg font-semibold"
        style={{ color: "var(--text-main)" }}
      >
        {content.title}
      </h3>

      <p
        className="mt-2 max-w-sm text-sm"
        style={{ color: "var(--text-secondary)" }}
      >
        {content.text}
      </p>
    </div>
  );
}

export default EmptyState;