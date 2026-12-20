import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

import Container from "../Container/Container.jsx";
import Logo from "../Logo.jsx";
import UserMenu from "../UserMenu/UserMenu.jsx";

const publicLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/movies", label: "Movies" },
  { to: "/watchlist", label: "Watchlist" },
];

const privateLinks = [
  { to: "/discover", label: "Discover" },
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
];

function Header() {
  const user = useSelector((state) => state.auth.user);

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("cinetrack-theme");
    if (saved) return saved === "dark";
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("cinetrack-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const links = user ? [...publicLinks, ...privateLinks] : publicLinks;

  const linkClass = ({ isActive }) =>
    `rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-200 lg:px-3 ${
      isActive
        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-main)]"
    }`;

  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  const themeButton = (
    <button
      type="button"
      onClick={() => setIsDark((p) => !p)}
      aria-label={themeLabel}
      title={themeLabel}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      style={{
        color: "var(--text-main)",
        background: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <svg
        key={isDark ? "sun" : "moon"}
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="motion-safe:animate-[spin_0.4s_ease-out]"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  );

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{ background: "var(--header-bg)", borderColor: "var(--border)" }}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between gap-3 md:h-[72px]">
          {/* Brand */}
          <Link to="/" className="group flex shrink-0 items-center gap-3">
            <Logo size={47} />
            <div className="flex flex-col leading-none">
              <span
                className="text-xl font-extrabold tracking-tight md:text-2xl"
                style={{ color: "var(--text-main)" }}
              >
                Cine<span style={{ color: "var(--accent)" }}>Track</span>
              </span>
              <span
                className="mt-1.5 hidden text-[10px] font-bold tracking-[0.2em] xl:block"
                style={{ color: "var(--text-secondary)" }}
              >
                SEARCH · WATCH · REMEMBER
              </span>
            </div>
          </Link>

          {/* Desktop and tablet links */}
          <div className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {themeButton}

            {user ? (
              <UserMenu />
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--bg-secondary)]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] sm:px-4 sm:py-2.5"
                  style={{ background: "var(--accent)" }}
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      </Container>
    </header>
  );
}

export default Header;