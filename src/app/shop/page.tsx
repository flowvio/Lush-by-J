import type { Metadata } from "next";
import { PRODUCTS, BRAND } from "@/lib/constants";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ShopContent } from "@/components/shop/ShopContent";

export const metadata: Metadata = {
  title: `Shop | ${BRAND.name}`,
  description:
    "Shop luxury lip glosses and lash care essentials from Lush by J. Botanical-infused formulas crafted to make you glow.",
  openGraph: {
    title: `Shop | ${BRAND.name}`,
    description:
      "Shop luxury lip glosses and lash care essentials from Lush by J. Botanical-infused formulas crafted to make you glow.",
    type: "website",
    url: "/shop",
  },
};

export default function ShopPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Shop" },
            ]}
            className="mb-8"
          />

          <div className="text-center max-w-2xl mx-auto">
            <p className="font-script text-xl text-rose-chrome mb-2">
              {BRAND.tagline}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-rich-espresso mb-4">
              Shop
            </h1>
            <div className="divider-gold" />
            <p className="font-body text-sm text-warm-taupe leading-relaxed mt-4">
              Luxury lip care and lash essentials crafted with real botanicals.
              Explore our collection and find your new favorites.
            </p>
          </div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ShopContent products={PRODUCTS} />
      </section>
    </main>
  );
}
