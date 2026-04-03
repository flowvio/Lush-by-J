import Link from "next/link";
import { BRAND, NAV_ITEMS } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-rich-espresso text-cream-silk">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-cream-silk">
              {BRAND.name}
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-warm-taupe">
              {BRAND.description}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-wider text-champagne-gold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-warm-taupe transition-colors hover:text-cream-silk"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-wider text-champagne-gold">
              Connect
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={BRAND.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-warm-taupe transition-colors hover:text-cream-silk"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={BRAND.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-warm-taupe transition-colors hover:text-cream-silk"
                >
                  TikTok
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.social.email}`}
                  className="font-body text-sm text-warm-taupe transition-colors hover:text-cream-silk"
                >
                  {BRAND.social.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-gold mt-12" />

        <p className="mt-6 text-center font-body text-xs text-warm-taupe">
          &copy; {currentYear} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
