import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const tabs = [
  { to: "/", label: "Home", icon: "fa-house", end: true },
  { to: "/movies", label: "Movies", icon: "fa-film" },
  { to: "/discover", label: "Discover", icon: "fa-magnifying-glass", primary: true },
  { to: "/watchlist", label: "Watchlist", icon: "fa-bookmark" },
  { to: "/profile", label: "Profile", icon: "fa-user" },
];

function BottomNav() {
  const user = useSelector((s) => s.auth.user);
  if (!user) return null;

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t backdrop-blur-xl md:hidden"
      style={{
        background: "var(--header-bg)",
        borderColor: "var(--border)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <ul className="mx-auto flex h-16 max-w-md items-stretch justify-around px-2">
        {tabs.map((tab) => (
          <li key={tab.to} className="flex flex-1">
            <NavLink
              to={tab.to}
              end={tab.end}
              aria-label={tab.label}
              className="flex flex-1 flex-col items-center justify-center gap-1"
            >
              {({ isActive }) =>
                tab.primary ? (
                  <>
                    <span
                      className={`-mt-6 flex h-12 w-12 items-center justify-center rounded-full text-lg text-white shadow-lg transition-transform duration-200 motion-safe:active:scale-90 ${
                        isActive ? "ring-4" : ""
                      }`}
                      style={{
                        background: "var(--accent)",
                        "--tw-ring-color": "var(--accent-soft)",
                      }}
                    >
                      <i className={`fa-solid ${tab.icon}`} aria-hidden="true" />
                    </span>
                    <span
                      className="text-[10px] font-semibold"
                      style={{ color: isActive ? "var(--accent)" : "var(--text-secondary)" }}
                    >
                      {tab.label}
                    </span>
                  </>
                ) : (
                  <>
                    <span
                      className="relative flex h-8 w-12 items-center justify-center rounded-full text-lg transition-colors duration-200"
                      style={{
                        background: isActive ? "var(--accent-soft)" : "transparent",
                        color: isActive ? "var(--accent)" : "var(--text-secondary)",
                      }}
                    >
                      <i className={`fa-solid ${tab.icon}`} aria-hidden="true" />
                    </span>
                    <span
                      className="text-[10px] font-semibold"
                      style={{ color: isActive ? "var(--accent)" : "var(--text-secondary)" }}
                    >
                      {tab.label}
                    </span>
                  </>
                )
              }
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default BottomNav;