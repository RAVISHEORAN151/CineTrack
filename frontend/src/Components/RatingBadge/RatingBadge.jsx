function RatingBadge({ rating }) {
  const value = Number(rating) || 0;

  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold"
      style={{
        color: value === 0 ? "var(--text-secondary)" : "var(--accent)",
        background: "var(--accent-soft)",
        borderColor: "var(--border)",
      }}
    >
      <i className="fa-solid fa-star text-[10px]" />

      {value === 0 ? "Not rated" : value.toFixed(1)}
    </span>
  );
}

export default RatingBadge;