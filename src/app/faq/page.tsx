import type { Metadata } from "next";
import Link from "next/link";
import { FAQ_ITEMS } from "@/lib/constants";
import { FAQ } from "@/components/ui/FAQ";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Lush by J lip glosses, lash serum, shipping, returns, and more.",
  openGraph: {
    title: "FAQ | Lush by J",
    description:
      "Find answers to common questions about our luxury lip care products, shipping, ingredients, and returns.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function FAQPage() {
  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative py-24 sm:py-32 bg-hero-gradient overflow-hidden">
        <div
          className="sparkle-container absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <span className="sparkle" style={{ top: "15%", left: "10%" }} />
          <span className="sparkle" style={{ top: "30%", right: "14%" }} />
          <span className="sparkle" style={{ top: "65%", left: "25%" }} />
          <span className="sparkle" style={{ top: "50%", right: "8%" }} />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <p className="font-script text-3xl text-rose-chrome mb-3">
            we&rsquo;ve got answers
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-rich-espresso mb-6">
            Frequently Asked Questions
          </h1>
          <div className="divider-gold" />
          <p className="font-body text-lg text-warm-taupe max-w-2xl mx-auto mt-6">
            Everything you need to know about our products, shipping, and more.
          </p>
        </div>
      </section>

      {/* ---- FAQ Accordion ---- */}
      <section className="section-padding" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto px-6">
          <h2 id="faq-heading" className="sr-only">
            Questions and Answers
          </h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ---- Still Have Questions CTA ---- */}
      <section className="py-20 sm:py-28 bg-hero-gradient relative overflow-hidden">
        <div
          className="sparkle-container absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <span className="sparkle" style={{ top: "20%", left: "18%" }} />
          <span className="sparkle" style={{ top: "55%", right: "15%" }} />
        </div>
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <p className="font-script text-3xl text-rose-chrome mb-3">
            still curious?
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-rich-espresso mb-6">
            Still Have Questions?
          </h2>
          <p className="font-body text-warm-taupe max-w-xl mx-auto mb-10 leading-relaxed">
            We would love to hear from you. Reach out and our team will get back
            to you within 24 hours.
          </p>
          <Link
            href="/contact"
            className="btn-primary text-base px-10 py-4 pulse-glow"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
