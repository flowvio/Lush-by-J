"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/lib/constants";

type Category = "all" | "lip-gloss" | "lash-care";
type SortOption = "featured" | "price-asc" | "price-desc";

interface ShopContentProps {
  products: Product[];
}

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "All" },
  { value: "lip-gloss", label: "Lip Gloss" },
  { value: "lash-care", label: "Lash Care" },
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function ShopContent({ products }: ShopContentProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredAndSorted = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "featured":
      default:
        // Keep original order
        break;
    }

    return result;
  }, [products, activeCategory, sortBy]);

  return (
    <div>
      {/* Filter & Sort Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        {/* Category Filters */}
        <div className="flex items-center gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveCategory(cat.value)}
              className={[
                "px-4 py-2 rounded-full text-xs font-body font-semibold uppercase tracking-wider transition-all duration-200",
                activeCategory === cat.value
                  ? "bg-rose-chrome text-white shadow-[0_2px_12px_rgba(212,135,143,0.25)]"
                  : "bg-white/70 text-rich-espresso/70 border border-soft-blush/60 hover:border-rose-chrome/40 hover:text-rose-chrome",
              ].join(" ")}
              aria-pressed={activeCategory === cat.value}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="sort-select"
            className="text-xs font-body font-medium text-warm-taupe uppercase tracking-wider"
          >
            Sort by
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="appearance-none bg-white/70 border border-soft-blush/60 rounded-full px-4 py-2 text-xs font-body font-semibold text-rich-espresso pr-8 cursor-pointer transition-colors duration-200 hover:border-rose-chrome/40 focus-visible:outline-2 focus-visible:outline-rose-chrome focus-visible:outline-offset-2"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23A08880' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 12px center",
            }}
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredAndSorted.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredAndSorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="font-display text-2xl text-warm-taupe mb-2">
            No products found
          </p>
          <p className="font-body text-sm text-warm-taupe/70">
            Try adjusting your filters to find what you are looking for.
          </p>
        </div>
      )}

      {/* Product Count */}
      <p className="text-center font-body text-xs text-warm-taupe mt-8">
        Showing {filteredAndSorted.length} of {products.length} products
      </p>
    </div>
  );
}
