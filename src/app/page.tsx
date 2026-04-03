import Link from "next/link";
import { PRODUCTS, REVIEWS, BRAND } from "@/lib/constants";
import { ProductCard } from "@/components/ui/ProductCard";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { Newsletter } from "@/components/ui/Newsletter";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Lush by J",
    url: "https://lushbyj.com",
    logo: "https://lushbyj.com/logo.png",
    description: BRAND.description,
    foundingDate: "2020",
    founders: [
      { "@type": "Person", name: "Jasmine" },
      { "@type": "Person", name: "Jaiyla" },
    ],
    sameAs: [BRAND.social.instagram, BRAND.social.tiktok, BRAND.social.facebook],
    contactPoint: {
      "@type": "ContactPoint",
      email: BRAND.social.email,
      contactType: "customer service",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ─── Hero Section ─── */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-hero-gradient overflow-hidden">
        {/* Decorative sparkles */}
        <div className="sparkle-container absolute inset-0 pointer-events-none" aria-hidden="true">
          <span className="sparkle" style={{ top: "12%", left: "10%" }} />
          <span className="sparkle" style={{ top: "20%", right: "15%" }} />
          <span className="sparkle" style={{ top: "65%", left: "8%" }} />
          <span className="sparkle" style={{ top: "45%", right: "12%" }} />
          <span className="sparkle" style={{ top: "80%", left: "20%" }} />
          <span className="sparkle" style={{ top: "30%", left: "85%" }} />
          <span className="sparkle" style={{ top: "75%", right: "25%" }} />
          <span className="sparkle" style={{ top: "10%", left: "50%" }} />
        </div>

        {/* Soft radial glow behind the text */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-30 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #F2D4D7 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 text-center px-6 animate-float">
          <h1 className="mb-2">
            <span className="block font-display text-7xl sm:text-8xl md:text-9xl font-bold tracking-tight text-rich-espresso leading-none">
              LUSH
            </span>
            <span className="block font-script text-4xl sm:text-5xl md:text-6xl text-rose-chrome mt-1">
              by J
            </span>
          </h1>

          <div className="divider-gold mt-6 mb-6" />

          <p className="font-body text-base sm:text-lg text-warm-taupe max-w-md mx-auto mb-10 tracking-wide">
            Natural beauty that heals, enhances &amp; empowers
          </p>

          <Link
            href="/shop"
            className="btn-primary text-base px-10 py-4 pulse-glow"
          >
            Shop the Collection
          </Link>
        </div>

        {/* Bottom fade into next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: "linear-gradient(to top, var(--color-cream-silk), transparent)" }}
          aria-hidden="true"
        />
      </section>

      {/* ─── Featured Products ─── */}
      <section className="section-padding" aria-labelledby="featured-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-script text-2xl text-rose-chrome mb-2">the collection</p>
            <h2
              id="featured-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-rich-espresso"
            >
              Our Bestsellers
            </h2>
            <div className="divider-rose mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/shop" className="btn-secondary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Brand Story / Why Lush by J ─── */}
      <section
        className="section-padding bg-soft-blush/30"
        aria-labelledby="brand-story-heading"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text Side */}
            <div>
              <p className="font-script text-2xl text-rose-chrome mb-2">our promise</p>
              <h2
                id="brand-story-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-rich-espresso mb-6"
              >
                Why Lush by J
              </h2>
              <p className="font-body text-warm-taupe leading-relaxed mb-6">
                Founded by sisters Jasmine and Jaiyla, Lush by J was born from a simple belief:
                beauty products should do more than look pretty&mdash;they should heal, nourish,
                and make you feel incredible from the inside out. Every formula is crafted with
                real botanicals and zero harmful chemicals, so you can glow with confidence
                knowing exactly what touches your skin.
              </p>
              <p className="font-body text-warm-taupe leading-relaxed">
                &ldquo;Lush&rdquo; is more than a name. It stands for lush ingredients, a
                luxurious experience, and lush results you can see and feel. This is beauty
                created with love, by sisters who believe every person deserves to shine.
              </p>
            </div>

            {/* Decorative gradient element */}
            <div className="relative flex items-center justify-center" aria-hidden="true">
              <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-rose-gradient opacity-20 blur-2xl absolute" />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-gradient-to-br from-soft-blush via-cream-silk to-champagne-gold-light/60 border border-soft-blush/60 flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <span className="block font-script text-5xl text-rose-chrome">Lush</span>
                  <span className="block font-display text-sm uppercase tracking-[0.3em] text-warm-taupe mt-2">
                    by J
                  </span>
                  <div className="divider-gold mt-3" />
                  <span className="block font-body text-xs text-warm-taupe/80 mt-2 tracking-wide">
                    Est. 2020
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Three Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
            {/* Pillar 1 */}
            <div className="text-center p-8 rounded-2xl bg-white/60 backdrop-blur-sm border border-soft-blush/40 card-hover">
              <div className="w-14 h-14 rounded-full bg-champagne-gold/15 flex items-center justify-center mx-auto mb-5">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                  <path d="M17 2.5c2 2 3.5 5.5 3.5 9.5" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-rich-espresso mb-3">
                Natural Ingredients
              </h3>
              <p className="font-body text-sm text-warm-taupe leading-relaxed">
                Real botanicals like jasmine petals, jojoba oil, and biotin peptides. We use
                what nature provides&mdash;never harsh chemicals or synthetic fillers.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="text-center p-8 rounded-2xl bg-white/60 backdrop-blur-sm border border-soft-blush/40 card-hover">
              <div className="w-14 h-14 rounded-full bg-champagne-gold/15 flex items-center justify-center mx-auto mb-5">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-rich-espresso mb-3">
                Healing Benefits
              </h3>
              <p className="font-body text-sm text-warm-taupe leading-relaxed">
                Our products do more than beautify. They moisturize dry lips, strengthen
                natural lashes, and promote calm through gentle aromatherapy.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="text-center p-8 rounded-2xl bg-white/60 backdrop-blur-sm border border-soft-blush/40 card-hover">
              <div className="w-14 h-14 rounded-full bg-champagne-gold/15 flex items-center justify-center mx-auto mb-5">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-rich-espresso mb-3">
                Feel-Good Beauty
              </h3>
              <p className="font-body text-sm text-warm-taupe leading-relaxed">
                Created with love by two sisters who believe beauty should be empowering,
                inclusive, and fun. When you feel good, you glow different.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="section-padding" aria-labelledby="reviews-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-script text-2xl text-rose-chrome mb-2">real reviews</p>
            <h2
              id="reviews-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-rich-espresso"
            >
              What Our Community Says
            </h2>
            <div className="divider-rose mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 6).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Newsletter ─── */}
      <section
        className="py-16 sm:py-20 bg-soft-blush/40"
        aria-labelledby="newsletter-heading"
      >
        <div className="max-w-3xl mx-auto px-6">
          <Newsletter />
        </div>
      </section>

      {/* ─── Instagram CTA ─── */}
      <section className="section-padding" aria-labelledby="instagram-heading">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-script text-2xl text-rose-chrome mb-2">join the community</p>
          <h2
            id="instagram-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-rich-espresso mb-4"
          >
            Follow the Glow
          </h2>
          <a
            href={BRAND.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-body text-champagne-gold font-semibold tracking-wide hover:text-champagne-gold-dark transition-colors mb-10"
          >
            @lushbyj
          </a>

          {/* Placeholder Instagram Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              "from-soft-blush to-rose-chrome-light/40",
              "from-champagne-gold-light/50 to-soft-blush",
              "from-rose-chrome-light/30 to-cream-silk",
              "from-soft-blush-light to-champagne-gold-light/40",
            ].map((gradient, index) => (
              <a
                key={index}
                href={BRAND.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-2xl overflow-hidden border border-soft-blush/40 card-hover"
                aria-label={`View Instagram post ${index + 1}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient}`}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-rose-chrome/20 backdrop-blur-sm">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10">
            <a
              href={BRAND.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Follow Us on Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
