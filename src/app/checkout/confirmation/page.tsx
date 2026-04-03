"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ConfirmationPage() {
  const { clearCart } = useCart();

  // Generate a mock order number on the client
  const orderNumber = useMemo(() => {
    const num = Math.floor(100000 + Math.random() * 900000);
    return `LBJ-${num}`;
  }, []);

  // Clear cart on mount
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 sm:py-32 bg-hero-gradient overflow-hidden">
        <div
          className="sparkle-container absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <span className="sparkle" style={{ top: "12%", left: "10%" }} />
          <span className="sparkle" style={{ top: "22%", right: "14%" }} />
          <span className="sparkle" style={{ top: "55%", left: "22%" }} />
          <span className="sparkle" style={{ top: "40%", right: "8%" }} />
          <span className="sparkle" style={{ top: "70%", left: "65%" }} />
        </div>

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          {/* Checkmark */}
          <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-champagne-gold/15 flex items-center justify-center ring-4 ring-champagne-gold/20">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C9A96E"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <p className="font-script text-3xl text-rose-chrome mb-3">
            thank you!
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-rich-espresso mb-4">
            Order Confirmed!
          </h1>
          <div className="divider-gold" />
          <p className="font-body text-warm-taupe max-w-xl mx-auto mt-6 leading-relaxed">
            Your order has been placed successfully. We are getting your goodies
            ready to ship. You will receive an email confirmation shortly.
          </p>
        </div>
      </section>

      {/* Order Details */}
      <section className="section-padding">
        <div className="max-w-lg mx-auto px-6">
          <div className="p-8 sm:p-10 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40 text-center">
            <h2 className="font-display text-xl font-semibold text-rich-espresso mb-6">
              Order Details
            </h2>

            <div className="space-y-4 font-body text-sm">
              <div className="flex justify-between py-3 border-b border-soft-blush/40">
                <span className="text-warm-taupe">Order Number</span>
                <span className="font-semibold text-rich-espresso">
                  {orderNumber}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b border-soft-blush/40">
                <span className="text-warm-taupe">Estimated Delivery</span>
                <span className="font-semibold text-rich-espresso">
                  3-5 business days
                </span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-warm-taupe">Confirmation Email</span>
                <span className="font-semibold text-rich-espresso">Sent</span>
              </div>
            </div>
          </div>

          {/* What's Next */}
          <div className="mt-8 p-6 rounded-2xl bg-champagne-gold/8 border border-champagne-gold/20">
            <h3 className="font-display text-lg font-semibold text-rich-espresso mb-3 text-center">
              What Happens Next?
            </h3>
            <ol className="space-y-3 font-body text-sm text-warm-taupe">
              <li className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-champagne-gold/20 flex items-center justify-center text-xs font-semibold text-champagne-gold">
                  1
                </span>
                <span>
                  You will receive an order confirmation email with your order
                  details.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-champagne-gold/20 flex items-center justify-center text-xs font-semibold text-champagne-gold">
                  2
                </span>
                <span>
                  We will prepare and package your order with care within 1-2
                  business days.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-champagne-gold/20 flex items-center justify-center text-xs font-semibold text-champagne-gold">
                  3
                </span>
                <span>
                  You will receive a shipping confirmation with tracking
                  information once your order is on its way.
                </span>
              </li>
            </ol>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href="/shop"
              className="btn-primary text-sm px-8 py-3.5 w-full sm:w-auto text-center"
            >
              Continue Shopping
            </Link>
            <button
              type="button"
              onClick={() =>
                alert(
                  `Tracking for order ${orderNumber} is not yet available. You will receive an email when your order ships.`
                )
              }
              className="btn-secondary text-sm px-8 py-3.5 w-full sm:w-auto text-center"
            >
              Track Order
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
