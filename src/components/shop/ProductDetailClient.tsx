"use client";

import { useState, useCallback } from "react";
import type { Product } from "@/lib/constants";
import { useCart } from "@/context/CartContext";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Button } from "@/components/ui/Button";

type Tab = "description" | "benefits" | "ingredients" | "usage";

interface ProductDetailClientProps {
  product: Product;
}

const tabs: { value: Tab; label: string }[] = [
  { value: "description", label: "Description" },
  { value: "benefits", label: "Benefits" },
  { value: "ingredients", label: "Ingredients" },
  { value: "usage", label: "How to Use" },
];

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = useCallback(() => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setShowToast(true);
    setQuantity(1);
    setTimeout(() => setShowToast(false), 2500);
  }, [addItem, product, quantity]);

  return (
    <>
      {/* Quantity + Add to Cart */}
      <div className="flex items-center gap-4 mt-6">
        <QuantitySelector
          quantity={quantity}
          onChange={setQuantity}
          min={1}
          max={10}
        />
        <Button
          variant="primary"
          size="lg"
          onClick={handleAddToCart}
          disabled={!product.inStock}
          fullWidth
          aria-label={`Add ${product.name} to cart`}
        >
          {product.inStock ? "Add to Cart" : "Sold Out"}
        </Button>
      </div>

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={[
          "mt-3 overflow-hidden transition-all duration-300",
          showToast ? "max-h-12 opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <div className="flex items-center gap-2 px-4 py-2 bg-champagne-gold/15 border border-champagne-gold/30 rounded-full">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C9A96E"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span className="text-xs font-body font-semibold text-champagne-gold-dark">
            Added to cart!
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10">
        <div
          className="flex border-b border-soft-blush/60"
          role="tablist"
          aria-label="Product information tabs"
        >
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.value}
              aria-controls={`panel-${tab.value}`}
              id={`tab-${tab.value}`}
              onClick={() => setActiveTab(tab.value)}
              className={[
                "px-4 py-3 text-xs font-body font-semibold uppercase tracking-wider transition-all duration-200 border-b-2 -mb-px",
                activeTab === tab.value
                  ? "border-rose-chrome text-rose-chrome"
                  : "border-transparent text-warm-taupe hover:text-rich-espresso hover:border-soft-blush",
              ].join(" ")}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="py-6">
          {/* Description Panel */}
          <div
            role="tabpanel"
            id="panel-description"
            aria-labelledby="tab-description"
            hidden={activeTab !== "description"}
          >
            <p className="font-body text-sm text-rich-espresso/80 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Benefits Panel */}
          <div
            role="tabpanel"
            id="panel-benefits"
            aria-labelledby="tab-benefits"
            hidden={activeTab !== "benefits"}
          >
            <ul className="space-y-3">
              {product.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C9A96E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="font-body text-sm text-rich-espresso/80 leading-relaxed">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ingredients Panel */}
          <div
            role="tabpanel"
            id="panel-ingredients"
            aria-labelledby="tab-ingredients"
            hidden={activeTab !== "ingredients"}
          >
            <p className="font-body text-sm text-rich-espresso/80 leading-relaxed">
              {product.ingredients}
            </p>
          </div>

          {/* How to Use Panel */}
          <div
            role="tabpanel"
            id="panel-usage"
            aria-labelledby="tab-usage"
            hidden={activeTab !== "usage"}
          >
            <p className="font-body text-sm text-rich-espresso/80 leading-relaxed">
              {product.usage}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
