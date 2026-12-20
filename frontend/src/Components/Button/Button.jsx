
import React, { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    className = "",
    ...props
  },
  ref
) {
  const base =
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary:
      "bg-[var(--accent)] text-white shadow-sm hover:bg-[var(--accent-hover)] hover:shadow-md",

    secondary:
      "border border-[var(--border)] bg-[var(--card)] text-[var(--text-main)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]",

    ghost:
  "border border-[var(--border)] bg-[var(--secondary)] text-[var(--text-main)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]",

    danger:
      "border border-red-500/20 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white",
  };

  return (
    <button
      ref={ref}
      className={twMerge(
        base,
        variants[variant] || variants.primary,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
