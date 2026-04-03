"use client";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
  className,
}: QuantitySelectorProps) {
  const decrement = () => {
    if (quantity > min) onChange(quantity - 1);
  };

  const increment = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  return (
    <div
      className={`inline-flex items-center border border-soft-blush rounded-full overflow-hidden ${className ?? ""}`}
      role="group"
      aria-label="Quantity selector"
    >
      <button
        type="button"
        onClick={decrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className="flex items-center justify-center w-8 h-8 text-rich-espresso transition-colors duration-200 hover:bg-soft-blush/60 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-rose-chrome focus-visible:outline-offset-[-2px]"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="2" y1="6" x2="10" y2="6" />
        </svg>
      </button>

      <span
        className="w-8 text-center text-sm font-body font-semibold text-rich-espresso tabular-nums select-none"
        aria-live="polite"
        aria-atomic="true"
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={increment}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className="flex items-center justify-center w-8 h-8 text-rich-espresso transition-colors duration-200 hover:bg-soft-blush/60 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-rose-chrome focus-visible:outline-offset-[-2px]"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="6" y1="2" x2="6" y2="10" />
          <line x1="2" y1="6" x2="10" y2="6" />
        </svg>
      </button>
    </div>
  );
}
