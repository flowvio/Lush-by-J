import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Meet the sisters behind Lush by J. Learn about our mission to create luxury beauty products with natural ingredients that heal, enhance, and empower.",
  openGraph: {
    title: "Our Story | Lush by J",
    description:
      "Meet the sisters behind Lush by J. Luxury beauty with natural ingredients that heal, enhance, and empower.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative py-24 sm:py-32 bg-hero-gradient overflow-hidden">
        {/* Decorative sparkles */}
        <div className="sparkle-container absolute inset-0 pointer-events-none" aria-hidden="true">
          <span className="sparkle" style={{ top: "15%", left: "12%" }} />
          <span className="sparkle" style={{ top: "25%", right: "18%" }} />
          <span className="sparkle" style={{ top: "70%", left: "22%" }} />
          <span className="sparkle" style={{ top: "50%", right: "10%" }} />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <p className="font-script text-3xl text-rose-chrome mb-3">get to know us</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-rich-espresso mb-6">
            Our Story
          </h1>
          <div className="divider-gold" />
          <p className="font-body text-lg text-warm-taupe max-w-2xl mx-auto mt-6">
            Built on sisterhood, powered by nature, made for you.
          </p>
        </div>
      </section>

      {/* ─── Brand Story ─── */}
      <section className="section-padding" aria-labelledby="story-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-script text-2xl text-rose-chrome mb-2">where it all began</p>
            <h2
              id="story-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-rich-espresso"
            >
              Born from a Shared Dream
            </h2>
            <div className="divider-rose mt-4" />
          </div>

          <div className="space-y-6 font-body text-warm-taupe leading-relaxed text-base sm:text-lg max-w-3xl mx-auto">
            <p>
              Lush by J was born from a shared dream between sisters Jasmine and Jaiyla&mdash;a
              dream to create beauty products that truly care for the people who use them. Growing
              up, they watched each other experiment with lip glosses and skincare, always searching
              for something that felt luxurious but was also genuinely good for their skin. They
              could never find both in one product. So they decided to make it themselves.
            </p>
            <p>
              What started as kitchen-table experiments with botanical oils and natural extracts
              quickly became something bigger. Friends fell in love with the glosses. Family members
              kept asking for more. The sisters realized they had created something special&mdash;products
              that did not just look beautiful, but actually healed and nourished from the
              very first swipe.
            </p>
            <p>
              The name &ldquo;Lush&rdquo; captures everything the brand stands for: lush, carefully
              sourced ingredients; a luxurious experience from unboxing to application; and lush,
              visible results that make you feel radiant. Every tube of gloss contains real jasmine
              petals or light-catching shimmer, and every bottle of lash serum is packed with
              biotin and peptides that strengthen lashes naturally.
            </p>
            <p>
              Lush by J is more than a beauty brand. It is a love letter to self-care, to
              feeling good in your own skin, and to the bond between two sisters who believe
              everyone deserves to glow. When you choose Lush by J, you are choosing products
              made with heart, science, and an unwavering commitment to your wellbeing.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Mission & Values ─── */}
      <section
        className="section-padding bg-soft-blush/30"
        aria-labelledby="values-heading"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="font-script text-2xl text-rose-chrome mb-2">what we stand for</p>
            <h2
              id="values-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-rich-espresso"
            >
              Our Values
            </h2>
            <div className="divider-rose mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Value 1 */}
            <div className="p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40 card-hover">
              <div className="w-12 h-12 rounded-full bg-champagne-gold/15 flex items-center justify-center mb-5">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-rich-espresso mb-3">
                Clean &amp; Safe
              </h3>
              <p className="font-body text-sm text-warm-taupe leading-relaxed">
                Every ingredient is carefully vetted. No parabens, no sulfates, no harmful
                chemicals&mdash;ever. We believe you should never have to compromise safety for
                beauty, and we formulate accordingly.
              </p>
            </div>

            {/* Value 2 */}
            <div className="p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40 card-hover">
              <div className="w-12 h-12 rounded-full bg-champagne-gold/15 flex items-center justify-center mb-5">
                <svg
                  width="24"
                  height="24"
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
                Made with Love
              </h3>
              <p className="font-body text-sm text-warm-taupe leading-relaxed">
                Every product carries the heart of two sisters who genuinely care. From the
                formulation process to the packaging design, love and intention go into each
                detail. This is not mass-produced beauty&mdash;it is personal.
              </p>
            </div>

            {/* Value 3 */}
            <div className="p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40 card-hover">
              <div className="w-12 h-12 rounded-full bg-champagne-gold/15 flex items-center justify-center mb-5">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                  <line x1="9" y1="9" x2="9.01" y2="9" />
                  <line x1="15" y1="9" x2="15.01" y2="9" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-rich-espresso mb-3">
                Empowerment First
              </h3>
              <p className="font-body text-sm text-warm-taupe leading-relaxed">
                Beauty should build you up. Our products are designed to enhance what you
                already have, not cover it up. We celebrate every skin tone, every style,
                and every version of &ldquo;beautiful.&rdquo;
              </p>
            </div>

            {/* Value 4 */}
            <div className="p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40 card-hover">
              <div className="w-12 h-12 rounded-full bg-champagne-gold/15 flex items-center justify-center mb-5">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-rich-espresso mb-3">
                Transparency Always
              </h3>
              <p className="font-body text-sm text-warm-taupe leading-relaxed">
                We list every ingredient, explain every benefit, and never hide behind
                marketing jargon. You deserve to know exactly what is in the products you
                put on your body&mdash;and why it is there.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Meet the Founders ─── */}
      <section className="section-padding" aria-labelledby="founders-heading">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="font-script text-2xl text-rose-chrome mb-2">the faces behind the brand</p>
            <h2
              id="founders-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-rich-espresso"
            >
              Meet the Founders
            </h2>
            <div className="divider-rose mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {/* Jasmine */}
            <div className="text-center">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 mx-auto mb-6 rounded-full overflow-hidden border-4 border-soft-blush/60 shadow-lg">
                <img
                  src="/images/founders/jasmine.png"
                  alt="Jasmine, Co-Founder of Lush by J"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="font-display text-2xl font-semibold text-rich-espresso mb-1">
                Jasmine
              </h3>
              <p className="font-body text-sm text-champagne-gold font-semibold uppercase tracking-widest mb-4">
                Co-Founder
              </p>
              <p className="font-body text-sm text-warm-taupe leading-relaxed max-w-sm mx-auto">
                The dreamer and formulator. Jasmine has always been fascinated by botanicals and
                their power to nourish skin. Her passion for clean ingredients drives every
                product in the Lush by J line, and she personally tests each formula until it
                meets her exacting standards.
              </p>
            </div>

            {/* Jaiyla */}
            <div className="text-center">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 mx-auto mb-6 rounded-full overflow-hidden border-4 border-soft-blush/60 shadow-lg">
                <img
                  src="/images/founders/jaiyla.jpg"
                  alt="Jaiyla, Co-Founder of Lush by J"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="font-display text-2xl font-semibold text-rich-espresso mb-1">
                Jaiyla
              </h3>
              <p className="font-body text-sm text-champagne-gold font-semibold uppercase tracking-widest mb-4">
                Co-Founder
              </p>
              <p className="font-body text-sm text-warm-taupe leading-relaxed max-w-sm mx-auto">
                The visionary and brand architect. Jaiyla brings the creative energy that makes
                Lush by J unforgettable&mdash;from the packaging you love to unbox, to the social
                content that inspires. She ensures every touchpoint feels as luxurious as the
                products themselves.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="font-body text-warm-taupe leading-relaxed max-w-2xl mx-auto">
              Together, Jasmine and Jaiyla combine science and creativity to build a beauty
              brand that is as thoughtful as it is glamorous. Their sisterly bond is the
              foundation of everything Lush by J creates&mdash;and that warmth shines through
              in every product.
            </p>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 sm:py-28 bg-hero-gradient relative overflow-hidden">
        <div className="sparkle-container absolute inset-0 pointer-events-none" aria-hidden="true">
          <span className="sparkle" style={{ top: "20%", left: "15%" }} />
          <span className="sparkle" style={{ top: "60%", right: "20%" }} />
          <span className="sparkle" style={{ top: "40%", left: "80%" }} />
        </div>

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <p className="font-script text-3xl text-rose-chrome mb-3">ready to glow?</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-rich-espresso mb-6">
            Experience the Lush Difference
          </h2>
          <p className="font-body text-warm-taupe max-w-xl mx-auto mb-10 leading-relaxed">
            Discover lip glosses crafted with real botanicals and a lash serum that delivers
            visible results. Your glow-up starts here.
          </p>
          <Link href="/shop" className="btn-primary text-base px-10 py-4 pulse-glow">
            Shop the Collection
          </Link>
        </div>
      </section>
    </>
  );
}
