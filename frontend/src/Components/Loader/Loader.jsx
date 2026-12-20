
import React from "react";

function Loader({ label = "Loading..." }) {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center"
      role="status"
      aria-label={label}
    >
      <div
        className="flex items-center gap-3 rounded-full border px-6 py-3"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <span
          className="h-5 w-5 animate-spin rounded-full border-2"
          style={{
            borderColor: "var(--accent-soft)",
            borderTopColor: "var(--accent)",
          }}
        />

        <span
          className="text-sm font-medium"
          style={{ color: "var(--text-main)" }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

export default Loader;
