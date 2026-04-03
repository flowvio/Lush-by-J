"use client";

import Link from "next/link";
import type { Product } from "@/lib/constants";
import { useCart } from "@/context/CartContext";
import { Button } from "./Button";

interface ProductCardProps {
  product: Product;
  className?: string;
}

const productGradients: Record<string, string> = {
  "jasmine-gloss":
    "from-cream-silk via-soft-blush-light to-champagne-gold-light/30",
  "lush-gloss": "from-soft-blush via-rose-chrome-light/40 to-soft-blush-light",
  "lash-serum":
    "from-warm-taupe-light/30 via-soft-blush-light to-cream-silk",
};

const fallbackGradient = "from-soft-blush-light via-cream-silk to-soft-blush";

export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCart();

  const gradient = productGradients[product.slug] ?? fallbackGradient;
  const hasImage = product.images.length > 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <article
      className={[
        "group relative flex flex-col bg-white/70 backdrop-blur-sm rounded-2xl overflow-hidden border border-soft-blush/40",
        "transition-all duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:-translate-y-1.5 hover:shadow-[0_8px_32px_rgba(212,135,143,0.15)]",
        className ?? "",
      ].join(" ")}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-chrome focus-visible:ring-offset-2 rounded-2xl"
        aria-label={`View ${product.name} - ${product.tagline}`}
      >
        <div
          className={`relative aspect-square bg-gradient-to-br ${gradient} overflow-hidden`}
        >
          {hasImage ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-script text-4xl text-rose-chrome/40 select-none">
                {product.name}
              </span>
            </div>
          )}

          {!product.inStock && (
            <div className="absolute inset-0 bg-cream-silk/60 flex items-center justify-center">
              <span className="font-body text-sm font-bold uppercase tracking-widest text-warm-taupe">
                Sold Out
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col flex-1 p-5">
          <h3 className="font-display text-xl font-semibold text-rich-espresso mb-1 group-hover:text-rose-chrome transition-colors duration-200">
            {product.name}
          </h3>

          <p className="font-body text-sm text-warm-taupe mb-4 leading-relaxed line-clamp-2">
            {product.tagline}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3">
            <span className="font-display text-xl font-bold text-rich-espresso">
              ${product.price.toFixed(2)}
            </span>

            <Button
              variant="primary"
              size="sm"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              aria-label={`Add ${product.name} to cart`}
            >
              {product.inStock ? "Add to Cart" : "Sold Out"}
            </Button>
          </div>
        </div>
      </Link>
    </article>
  );
}
