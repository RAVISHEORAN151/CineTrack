import React from "react";
import { StatsCard } from "../index";

const Svg = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

// film strip
const FilmIcon = () => (
  <Svg>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7 3v18M17 3v18M3 8h4M17 8h4M3 12h18M3 16h4M17 16h4" />
  </Svg>
);

// check inside a circle
const CheckIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12.5 2.5 2.5 4.5-5" />
  </Svg>
);

// bookmark
const BookmarkIcon = () => (
  <Svg>
    <path d="M6 3h12v18l-6-4-6 4z" />
  </Svg>
);

// star
const StarIcon = () => (
  <Svg>
    <path
      d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"
      fill="currentColor"
    />
  </Svg>
);

function StatsSection({ stats }) {
  const { totalMovies, watchedMovies, wantToWatchMovies, averageRating } = stats;

  const percentWatched = totalMovies
    ? Math.round((watchedMovies / totalMovies) * 100)
    : 0;

  return (
    <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatsCard
        label="Total movies"
        value={totalMovies}
        icon={<FilmIcon />}
        hint="In your collection"
        tone="accent"
      />
      <StatsCard
        label="Watched"
        value={watchedMovies}
        icon={<CheckIcon />}
        hint={`${percentWatched}% of your list`}
        tone="success"
      />
      <StatsCard
        label="Want to watch"
        value={wantToWatchMovies}
        icon={<BookmarkIcon />}
        hint="Waiting for movie night"
        tone="warning"
      />
      <StatsCard
        label="Average rating"
        value={averageRating === 0 ? "—" : averageRating.toFixed(1)}
        icon={<StarIcon />}
        hint={averageRating === 0 ? "No ratings yet" : "Out of 10"}
        tone="info"
      />
    </section>
  );
}

export default StatsSection;