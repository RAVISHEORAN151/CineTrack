
import React, { forwardRef, useId } from "react";

const Textarea = forwardRef(function Textarea(
  {
    error,
    label,
    rows = 4,
    className = "",
    ...props
  },
  ref
) {
  const id = useId();

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1 block text-sm font-medium"
          style={{ color: "var(--text-main)" }}
        >
          {label}
        </label>
      )}

      <textarea
        id={id}
        ref={ref}
        rows={rows}
        aria-invalid={Boolean(error)}
        className={`w-full resize-none rounded-lg border px-3 py-2 text-sm outline-none transition-all duration-200 focus:ring-2 ${className}`}
        style={{
          backgroundColor: "var(--bg-secondary)",
          color: "var(--text-main)",
          borderColor: error ? "var(--danger)" : "var(--border)",
          "--tw-ring-color": "var(--accent-soft)",
        }}
        {...props}
      />

      {error && (
        <p className="mt-1 text-xs" style={{ color: "var(--danger)" }}>
          {error}
        </p>
      )}
    </div>
  );
});

export default Textarea;
