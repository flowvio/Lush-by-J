interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: 14,
  md: 18,
  lg: 24,
};

function StarIcon({
  filled,
  pixelSize,
}: {
  filled: boolean;
  pixelSize: number;
}) {
  return (
    <svg
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 24 24"
      fill={filled ? "#C9A96E" : "none"}
      stroke={filled ? "#C9A96E" : "#A08880"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ opacity: filled ? 1 : 0.35 }}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function StarRating({ rating, size = "md", className }: StarRatingProps) {
  const pixelSize = sizeMap[size];
  const roundedRating = Math.round(Math.min(5, Math.max(0, rating)));

  return (
    <div
      className={`inline-flex items-center gap-0.5 ${className ?? ""}`}
      role="img"
      aria-label={`${roundedRating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} filled={i < roundedRating} pixelSize={pixelSize} />
      ))}
    </div>
  );
}
