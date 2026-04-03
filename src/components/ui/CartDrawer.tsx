"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { SHIPPING } from "@/lib/constants";
import { Button } from "./Button";
import { QuantitySelector } from "./QuantitySelector";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    itemCount,
    subtotal,
    shipping,
    total,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Focus trap and restore focus on close
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      // Small delay to allow animation to start
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeCart();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  // Focus trap
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key !== "Tab" || !drawerRef.current) return;

      const focusableElements = drawerRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    },
    []
  );

  const freeShippingRemaining = Math.max(
    0,
    SHIPPING.freeShippingThreshold - subtotal
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className={[
          "fixed inset-0 z-40 bg-rich-espresso/40 backdrop-blur-sm transition-opacity duration-300",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        ].join(" ")}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onKeyDown={handleKeyDown}
        className={[
          "fixed top-0 right-0 z-50 h-full w-full max-w-md bg-cream-silk shadow-2xl",
          "flex flex-col",
          "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-soft-blush/60">
          <h2 className="font-display text-2xl font-semibold text-rich-espresso">
            Your Cart
            {itemCount > 0 && (
              <span className="ml-2 text-base font-body text-warm-taupe">
                ({itemCount})
              </span>
            )}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 hover:bg-soft-blush/60 focus-visible:outline-2 focus-visible:outline-rose-chrome focus-visible:outline-offset-2"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-soft-blush/40 flex items-center justify-center mb-6">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A08880"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </div>
            <h3 className="font-display text-xl font-semibold text-rich-espresso mb-2">
              Your cart is empty
            </h3>
            <p className="font-body text-sm text-warm-taupe mb-6">
              Discover our botanical-infused lip glosses and lash care.
            </p>
            <Button
              as="a"
              href="/shop"
              variant="primary"
              size="md"
              onClick={closeCart}
            >
              Shop Now
            </Button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            {freeShippingRemaining > 0 && (
              <div className="px-6 py-3 bg-soft-blush/30 border-b border-soft-blush/40">
                <p className="font-body text-xs text-rich-espresso/70 text-center">
                  Add{" "}
                  <span className="font-semibold text-rose-chrome">
                    ${freeShippingRemaining.toFixed(2)}
                  </span>{" "}
                  more for free shipping!
                </p>
                <div className="mt-2 h-1.5 rounded-full bg-soft-blush overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-rose-chrome to-champagne-gold transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (subtotal / SHIPPING.freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => {
                const hasImage = item.product.images.length > 0;

                return (
                  <div
                    key={item.product.id}
                    className="flex gap-4 py-4 border-b border-soft-blush/30 last:border-b-0"
                  >
                    {/* Product image */}
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gradient-to-br from-soft-blush-light to-cream-silk shrink-0">
                      {hasImage ? (
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="font-script text-lg text-rose-chrome/40">
                            {item.product.name}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-semibold text-rich-espresso truncate">
                            {item.product.name}
                          </h3>
                          <p className="font-body text-xs text-warm-taupe truncate">
                            {item.product.tagline}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          aria-label={`Remove ${item.product.name} from cart`}
                          className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full hover:bg-soft-blush/60 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-rose-chrome"
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-warm-taupe"
                            aria-hidden="true"
                          >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <QuantitySelector
                          quantity={item.quantity}
                          onChange={(q) =>
                            updateQuantity(item.product.id, q)
                          }
                        />
                        <span className="font-display text-base font-bold text-rich-espresso">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="border-t border-soft-blush/60 px-6 py-5 space-y-3 bg-white/50">
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-warm-taupe">Subtotal</span>
                <span className="text-rich-espresso font-medium">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-warm-taupe">Shipping</span>
                <span className="text-rich-espresso font-medium">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center justify-between font-display text-lg font-bold pt-2 border-t border-soft-blush/40">
                <span className="text-rich-espresso">Total</span>
                <span className="text-rich-espresso">${total.toFixed(2)}</span>
              </div>

              <Link
                href="/checkout"
                onClick={closeCart}
                className="block mt-2"
              >
                <Button
                  as="button"
                  variant="primary"
                  size="lg"
                  fullWidth
                  tabIndex={-1}
                >
                  Checkout
                </Button>
              </Link>

              <button
                type="button"
                onClick={closeCart}
                className="w-full text-center font-body text-xs text-warm-taupe hover:text-rose-chrome transition-colors duration-200 pt-1"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
