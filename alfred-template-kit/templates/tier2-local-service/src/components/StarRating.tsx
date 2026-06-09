type StarRatingProps = {
  rating: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
};

function Star({ fill }: { fill: number }) {
  const pct = `${Math.min(1, Math.max(0, fill)) * 100}%`;

  return (
    <span className="relative inline-block leading-none">
      <span className="text-amber-200">★</span>
      <span
        className="absolute left-0 top-0 overflow-hidden text-amber-500"
        style={{ width: pct }}
        aria-hidden
      >
        ★
      </span>
    </span>
  );
}

export function StarRating({
  rating,
  max = 5,
  size = "md",
  label,
}: StarRatingProps) {
  const sizeClass = size === "sm" ? "text-sm" : "text-lg";

  return (
    <div
      className={`inline-flex items-center gap-0.5 ${sizeClass}`}
      role="img"
      aria-label={label ?? `${rating} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, i) => (
        <Star key={i} fill={rating - i} />
      ))}
    </div>
  );
}
