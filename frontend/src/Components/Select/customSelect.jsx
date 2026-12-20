
import React, { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

function CustomSelect({
  options = [],
  value,
  onChange,
  placeholder = "Select an option",
  className = "",
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  const selectedOption = options.find(
    (option) => option.value === value
  );

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (option) => {
    onChange?.(option.value);
    setIsOpen(false);
  };

  return (
    <div
      ref={selectRef}
      className={twMerge("relative w-full", className)}
    >
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
        style={{
          backgroundColor: "var(--secondary)",
          color: "var(--text-main)",
          borderColor: isOpen ? "var(--accent)" : "var(--border)",
          boxShadow: isOpen
            ? "0 0 0 2px var(--accent-soft)"
            : "none",
        }}
      >
        <span className="truncate">
          {selectedOption?.label || placeholder}
        </span>

        <i
          className={`fa-solid fa-chevron-down shrink-0 text-xs transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          style={{ color: "var(--accent)" }}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border p-1 shadow-lg"
          style={{
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
          }}
        >
          {options.map((option) => {
            const isSelected = option.value === value;

            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(option)}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm transition-colors duration-150"
                  style={{
                    backgroundColor: isSelected
                      ? "var(--accent-soft)"
                      : "transparent",
                    color: isSelected
                      ? "var(--accent)"
                      : "var(--text-main)",
                    fontWeight: isSelected ? 600 : 400,
                  }}
                  onMouseEnter={(event) => {
                    if (!isSelected) {
                      event.currentTarget.style.backgroundColor =
                        "var(--hover)";
                    }
                  }}
                  onMouseLeave={(event) => {
                    if (!isSelected) {
                      event.currentTarget.style.backgroundColor =
                        "transparent";
                    }
                  }}
                >
                  <span>{option.label}</span>

                  {isSelected && (
                    <i className="fa-solid fa-check text-xs" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default CustomSelect;
