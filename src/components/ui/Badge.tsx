type BadgeVariant = "bestseller" | "new" | "natural";

interface BadgeProps {
  variant: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  bestseller:
    "bg-champagne-gold/15 text-champagne-gold-dark border border-champagne-gold/30",
  new: "bg-rose-chrome/15 text-rose-chrome-dark border border-rose-chrome/30",
  natural:
    "bg-warm-taupe/15 text-warm-taupe border border-warm-taupe/30",
};

const variantLabels: Record<BadgeVariant, string> = {
  bestseller: "Bestseller",
  new: "New",
  natural: "Natural",
};

export function Badge({ variant, className }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center px-2.5 py-0.5",
        "rounded-full text-[10px] font-body font-bold uppercase tracking-widest",
        variantStyles[variant],
        className ?? "",
      ].join(" ")}
    >
      {variantLabels[variant]}
    </span>
  );
}
