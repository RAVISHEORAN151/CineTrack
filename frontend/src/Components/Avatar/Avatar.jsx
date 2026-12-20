
function Avatar({ src, name = "", size = 40, className = "" }) {
  const style = {
    width: size,
    height: size,
    fontSize: size * 0.4,
    backgroundColor: "var(--accent)",
    color: "#FFFFFF",
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name || "Profile picture"}
        style={style}
        className={`shrink-0 rounded-2xl object-cover ${className}`}
      />
    );
  }

  return (
    <span
      style={style}
      className={`flex shrink-0 items-center justify-center rounded-2xl font-bold ${className}`}
    >
      {name?.[0]?.toUpperCase() || "U"}
    </span>
  );
}

export default Avatar;
