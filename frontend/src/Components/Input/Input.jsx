
import React, { forwardRef, useId } from "react";
import { twMerge } from "tailwind-merge";

const Input = forwardRef(function Input(
  {
    label,
    error,
    className = "",
    inputType = "text",
    type,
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

      <input
        id={id}
        ref={ref}
        type={type || inputType}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={twMerge(
          "w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition duration-200",
          "placeholder:opacity-60 focus:ring-2",
          "disabled:cursor-not-allowed disabled:opacity-60",
          className
        )}
        style={{
          background: "var(--secondary)",
          color: "var(--text-main)",
          borderColor: error ? "#DC5656" : "var(--border)",
          "--tw-ring-color": "var(--accent-soft)",
        }}
        {...props}
      />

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

export default Input;
