
import React, { forwardRef, useId } from "react";
import { twMerge } from "tailwind-merge";

const Select = forwardRef(function Select(
  {
    options = [],
    error,
    className = "",
    label,
    children,
    ...props
  },
  ref
) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium"
          style={{ color: "var(--text-main)" }}
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          id={id}
          ref={ref}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={twMerge(
            "w-full appearance-none rounded-lg border px-4 py-2.5 pr-10 text-sm",
            "cursor-pointer outline-none transition-all duration-200",
            "focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",
            className
          )}
          style={{
            backgroundColor: "var(--secondary)",
            color: "var(--text-main)",
            borderColor: error ? "#DC5656" : "var(--border)",
            "--tw-ring-color": "var(--accent)",
          }}
          {...props}
        >
          {children ||
            options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                style={{
                  backgroundColor: "var(--card)",
                  color: "var(--text-main)",
                }}
              >
                {option.label}
              </option>
            ))}
        </select>

        <span
          className="pointer-events-none absolute inset-y-0 right-3 flex items-center"
          style={{ color: "var(--accent)" }}
        >
          <i className="fa-solid fa-chevron-down text-xs" />
        </span>
      </div>

      {error && (
        <p
          id={errorId}
          className="mt-1.5 text-xs text-red-500"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
});

export default Select;
