import React from "react";
import CustomSelect from "../Select/CustomSelect";

function SortSelect({ value, onChange }) {
  const sortOptions = [
    { value: "newest", label: "Recently added" },
    { value: "title", label: "Title (A–Z)" },
    { value: "year", label: "Year (newest first)" },
    { value: "rating", label: "Rating (highest first)" },
  ];

  return (
    <CustomSelect
      options={sortOptions}
      value={value}
      onChange={onChange}
      placeholder="Sort movies"
    />
  );
}

export default SortSelect;