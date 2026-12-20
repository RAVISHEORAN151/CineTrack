import React from "react";
import { Button } from "../index";
import { STATUS_OPTIONS } from "../../utils/constants";

function FilterBar({ value, onChange }) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter by status"
    >
      {STATUS_OPTIONS.map((option) => (
        <Button
          key={option.value}
          type="button"
          variant={value === option.value ? "primary" : "secondary"}
          aria-pressed={value === option.value}
          className="px-3 py-2 text-xs sm:text-sm"
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}

export default FilterBar;