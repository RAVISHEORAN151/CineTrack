
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-6 py-24 text-center">
      <p className="bg-gradient-to-r from-[#A92E4D] to-[#D94D70] bg-clip-text text-6xl font-extrabold text-transparent">
        404
      </p>

      <h1
        className="mt-4 text-2xl font-bold"
        style={{ color: "var(--text-main)" }}
      >
        Page not found
      </h1>

      <p
        className="mt-2 max-w-sm text-sm leading-6"
        style={{ color: "var(--text-secondary)" }}
      >
        Sorry, the page you're looking for doesn't exist or may have moved.
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:opacity-90"
        style={{ backgroundColor: "var(--accent)" }}
      >
        <i className="fa-solid fa-arrow-left text-xs" />
        Back to home
      </Link>
    </div>
  );
}

export default NotFound;
