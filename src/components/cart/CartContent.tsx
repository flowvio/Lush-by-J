"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { PRODUCTS, SHIPPING } from "@/lib/constants";
import type { Product } from "@/lib/constants";

/* ── Gradient map per product for placeholders ── */
const PRODUCT_GRADIENTS: Record<string, string> = {
  "jasmine-gloss": "from-cream-silk via-soft-blush to-champagne-gold-light/50",
  "lush-gloss": "from-rose-chrome-light/40 via-soft-blush to-cream-silk",
  "lash-serum": "from-soft-blush via-cream-silk to-warm-taupe-light/40",
};

function getGradient(id: string) {
  return PRODUCT_GRADIENTS[id] ?? "from-soft-blush via-cream-silk to-champagne-gold-light/50";
}

/* ── Remove Icon ── */
function TrashIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

/* ── Bag Icon for empty state ── */
function EmptyBagIllustration() {
  return (
    <div className="relative w-32 h-32 mx-auto mb-8">
      <div className="absolute inset-0 rounded-full bg-soft-blush/40 animate-[pulse-glow_3s_ease-in-out_infinite]" />
      <div className="relative w-full h-full flex items-center justify-center">
        <svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#D4878F"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      </div>
    </div>
  );
}

/* ── Cross-Sell Card ── */
function CrossSellCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="flex flex-col items-center p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40 card-hover">
      <div
        className={`w-full aspect-square rounded-xl bg-gradient-to-br ${getGradient(product.id)} flex items-center justify-center mb-4`}
      >
        <span className="font-script text-3xl text-rose-chrome/40">
          {product.name[0]}
        </span>
      </div>
      <h3 className="font-display text-lg font-semibold text-rich-espresso mb-1">
        {product.name}
      </h3>
      <p className="font-body text-sm text-warm-taupe mb-3">
        ${product.price.toFixed(2)}
      </p>
      <button
        onClick={() => addItem(product)}
        className="btn-primary text-xs px-5 py-2"
      >
        Add to Cart
      </button>
    </div>
  );
}

/* ── Main Cart Content ── */
export default function CartContent() {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    shipping,
    total,
    itemCount,
  } = useCart();

  const crossSellProducts = PRODUCTS.filter(
    (p) => !items.some((item) => item.product.id === p.id)
  );

  const freeShippingRemaining = Math.max(
    0,
    SHIPPING.freeShippingThreshold - subtotal
  );
  const freeShippingProgress = Math.min(
    100,
    (subtotal / SHIPPING.freeShippingThreshold) * 100
  );

  /* ── Empty Cart ── */
  if (items.length === 0) {
    return (
      <>
        <section className="relative py-16 sm:py-20 bg-hero-gradient overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <p className="font-script text-3xl text-rose-chrome mb-3">
              your bag
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-rich-espresso mb-4">
              Shopping Cart
            </h1>
            <div className="divider-gold" />
          </div>
        </section>

        <section className="section-padding">
          <div className="max-w-lg mx-auto px-6 text-center">
            <EmptyBagIllustration />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-rich-espresso mb-3">
              Your Cart is Empty
            </h2>
            <p className="font-body text-warm-taupe mb-8 leading-relaxed">
              Looks like you have not added anything yet. Explore our collection
              and find your new favorites.
            </p>
            <Link href="/shop" className="btn-primary text-base px-10 py-4">
              Start Shopping
            </Link>
          </div>
        </section>
      </>
    );
  }

  /* ── Cart with Items ── */
  return (
    <>
      {/* Hero */}
      <section className="relative py-16 sm:py-20 bg-hero-gradient overflow-hidden">
        <div
          className="sparkle-container absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <span className="sparkle" style={{ top: "20%", left: "10%" }} />
          <span className="sparkle" style={{ top: "50%", right: "12%" }} />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <p className="font-script text-3xl text-rose-chrome mb-3">
            your bag
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-rich-espresso mb-4">
            Shopping Cart
          </h1>
          <div className="divider-gold" />
          <p className="font-body text-warm-taupe mt-4">
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>
      </section>

      {/* Cart Body */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-6">
              {/* Free Shipping Bar */}
              {freeShippingRemaining > 0 && (
                <div className="p-4 rounded-xl bg-champagne-gold/10 border border-champagne-gold/20">
                  <p className="font-body text-sm text-rich-espresso mb-2">
                    Add{" "}
                    <span className="font-semibold text-champagne-gold">
                      ${freeShippingRemaining.toFixed(2)}
                    </span>{" "}
                    more for free shipping!
                  </p>
                  <div className="w-full h-2 bg-soft-blush/50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-champagne-gold to-champagne-gold-light rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${freeShippingProgress}%` }}
                      role="progressbar"
                      aria-valuenow={freeShippingProgress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Free shipping progress"
                    />
                  </div>
                </div>
              )}

              {freeShippingRemaining === 0 && (
                <div className="p-4 rounded-xl bg-champagne-gold/10 border border-champagne-gold/20 flex items-center gap-3">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C9A96E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <p className="font-body text-sm text-rich-espresso font-semibold">
                    You have unlocked free shipping!
                  </p>
                </div>
              )}

              {/* Cart Items */}
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40"
                >
                  {/* Product Image Placeholder */}
                  <div
                    className={`shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-gradient-to-br ${getGradient(item.product.id)} flex items-center justify-center`}
                  >
                    <span className="font-script text-3xl text-rose-chrome/40">
                      {item.product.name[0]}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-rich-espresso">
                          {item.product.name}
                        </h3>
                        <p className="font-body text-sm text-warm-taupe mt-0.5">
                          ${item.product.price.toFixed(2)} each
                        </p>
                      </div>
                      <p className="font-display text-lg font-semibold text-rich-espresso whitespace-nowrap">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <QuantitySelector
                        quantity={item.quantity}
                        onChange={(qty) =>
                          updateQuantity(item.product.id, qty)
                        }
                      />
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="flex items-center gap-1.5 text-warm-taupe hover:text-rose-chrome transition-colors duration-200"
                        aria-label={`Remove ${item.product.name} from cart`}
                      >
                        <TrashIcon />
                        <span className="font-body text-xs uppercase tracking-wider hidden sm:inline">
                          Remove
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 font-body text-sm text-rose-chrome hover:text-rose-chrome-dark transition-colors duration-200"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 p-6 sm:p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40">
                <h2 className="font-display text-xl font-semibold text-rich-espresso mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 font-body text-sm">
                  <div className="flex justify-between text-warm-taupe">
                    <span>
                      Subtotal ({itemCount}{" "}
                      {itemCount === 1 ? "item" : "items"})
                    </span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-warm-taupe">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-champagne-gold font-semibold">
                          Free
                        </span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="border-t border-soft-blush/60 pt-3 mt-3">
                    <div className="flex justify-between text-rich-espresso font-semibold text-base">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="btn-primary w-full mt-6 py-3.5 text-sm"
                >
                  Proceed to Checkout
                </Link>

                <p className="font-body text-xs text-warm-taupe/60 text-center mt-4">
                  Shipping &amp; taxes calculated at checkout
                </p>
              </div>
            </div>
          </div>

          {/* Cross-Sell Section */}
          {crossSellProducts.length > 0 && (
            <div className="mt-20">
              <div className="text-center mb-10">
                <p className="font-script text-2xl text-rose-chrome mb-2">
                  you might also love
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-rich-espresso">
                  Complete Your Glow
                </h2>
                <div className="divider-rose mt-4" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {crossSellProducts.map((product) => (
                  <CrossSellCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
