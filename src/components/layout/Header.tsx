"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, BRAND } from "@/lib/constants";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { itemCount, toggleCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-cream-silk/80 backdrop-blur-md border-b border-soft-blush/30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-wide text-rich-espresso"
        >
          {BRAND.name}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "font-body text-sm font-medium uppercase tracking-wider transition-colors hover:text-rose-chrome",
                pathname === item.href ? "text-rose-chrome" : "text-rich-espresso",
              ].join(" ")}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side: cart + mobile hamburger */}
        <div className="flex items-center gap-2">
          {/* Cart button */}
          <button
            onClick={toggleCart}
            aria-label={`Shopping cart with ${itemCount} items`}
            className="relative rounded-full p-2 transition-colors hover:bg-soft-blush"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6 text-rich-espresso"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-chrome text-xs font-bold text-white">
                {itemCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex items-center justify-center w-10 h-10 rounded-full transition-colors hover:bg-soft-blush md:hidden"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-rich-espresso"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={[
          "fixed left-0 right-0 top-[73px] z-[60] overflow-y-auto",
          "h-[calc(100vh-73px)]",
          "bg-[#FFF5EF]",
          "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none",
        ].join(" ")}
      >
        <nav
          className="flex flex-col items-center gap-1 px-6 pt-8"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "w-full text-center py-4 font-display text-2xl font-semibold tracking-wide transition-colors",
                "border-b border-soft-blush/30",
                pathname === item.href
                  ? "text-rose-chrome"
                  : "text-rich-espresso hover:text-rose-chrome",
              ].join(" ")}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-8 flex items-center gap-6">
            <a
              href="https://instagram.com/lushbyj"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-warm-taupe hover:text-rose-chrome transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com/@lushbyj"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-warm-taupe hover:text-rose-chrome transition-colors"
            >
              TikTok
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
