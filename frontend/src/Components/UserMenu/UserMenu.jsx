
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";

function UserMenu() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  if (!user) return null;

  const itemClass =
    "block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] hover:translate-x-0.5";

  const handleLogout = () => {
    dispatch(logout());
    setOpen(false);
    navigate("/login");
  };

  return (
    <div className="relative" ref={ref}>

      {/* Profile button */}
      <button
        type="button"
        aria-label="Open user menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
        className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-white transition-all duration-200 hover:opacity-90 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
        style={{
          background: "var(--accent)",
          "--tw-ring-offset-color": "var(--bg-main)",
        }}
      >
        {user.name?.[0]?.toUpperCase() ?? "U"}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-3 w-60 overflow-hidden rounded-xl border p-2 shadow-xl"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.16)",
          }}
        >
          {/* User information */}
          <div className="px-3 py-3">
            <p
              className="truncate text-sm font-semibold"
              style={{ color: "var(--text-main)" }}
            >
              {user.name}
            </p>

            <p
              className="mt-1 truncate text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              {user.email}
            </p>
          </div>

          <div
            className="my-1 border-t"
            style={{ borderColor: "var(--border)" }}
          />

          {/* Profile */}
          <Link
            to="/profile"
            role="menuitem"
            className={itemClass}
            style={{ color: "var(--text-main)" }}
            onClick={() => setOpen(false)}
          >
            Profile
          </Link>

          {/* Settings */}
          <Link
            to="/settings"
            role="menuitem"
            className={itemClass}
            style={{ color: "var(--text-main)" }}
            onClick={() => setOpen(false)}
          >
            Settings
          </Link>

          <div
            className="my-1 border-t"
            style={{ borderColor: "var(--border)" }}
          />

          {/* Logout */}
          <button
            type="button"
            role="menuitem"
            className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 hover:bg-[var(--danger)]/10"
            style={{ color: "var(--danger)" }}
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
