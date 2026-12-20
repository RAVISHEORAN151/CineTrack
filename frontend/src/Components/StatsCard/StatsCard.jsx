const TONES = {
  accent: "var(--accent, #A92E4D)",
  success: "var(--success, #16A34A)",
  warning: "var(--warning, #D97706)",
  info: "var(--info, #7C3AED)",
};

function StatsCard({ label, value, icon, hint, tone = "accent" }) {
  const color = TONES[tone] ?? TONES.accent;

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 hover:shadow-lg hover:shadow-black/10 motion-safe:hover:-translate-y-1"
      style={{
        background: "var(--bg-card, #ffffff)",
        borderColor: "var(--border, #EAD9DE)",
      }}
    >
      {/* soft glow in the corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-10 blur-3xl transition duration-300 group-hover:opacity-25 motion-safe:group-hover:scale-125"
        style={{ background: color }}
      />

      <div className="relative flex items-center justify-between gap-3">
        <p
          className="text-sm font-medium"
          style={{ color: "var(--text-secondary, #806C73)" }}
        >
          {label}
        </p>

        {icon && (
          <span
            aria-hidden="true"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6"
            style={{ color }}
          >
            {/* tinted background layer (works in every browser) */}
            <span
              className="absolute inset-0 rounded-xl opacity-15"
              style={{ background: color }}
            />
            <span className="relative">{icon}</span>
          </span>
        )}
      </div>

      <p
        className="relative mt-4 text-3xl font-bold tabular-nums tracking-tight sm:text-4xl"
        style={{ color: "var(--text-main, #25171C)" }}
      >
        {value}
      </p>

      {hint && (
        <p
          className="relative mt-1 text-xs"
          style={{ color: "var(--text-secondary, #806C73)" }}
        >
          {hint}
        </p>
      )}

      {/* bar that slides in on hover */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ background: color }}
      />
    </div>
  );
}

export default StatsCard;