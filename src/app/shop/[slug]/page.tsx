import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, REVIEWS, BRAND, SHIPPING } from "@/lib/constants";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { StarRating } from "@/components/ui/StarRating";
import { Badge } from "@/components/ui/Badge";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";

// ─── Static Params ───────────────────────────

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

// ─── Dynamic Metadata ────────────────────────

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: `Product Not Found | ${BRAND.name}`,
    };
  }

  return {
    title: `${product.name} | ${BRAND.name}`,
    description: product.tagline + ". " + product.description.slice(0, 140) + "...",
    openGraph: {
      title: `${product.name} | ${BRAND.name}`,
      description: product.tagline,
      type: "website",
      url: `/shop/${product.slug}`,
      images: product.images[0] ? [{ url: product.images[0] }] : undefined,
    },
  };
}

// ─── Helpers ─────────────────────────────────

const productGradients: Record<string, string> = {
  "jasmine-gloss":
    "from-cream-silk via-soft-blush-light to-champagne-gold-light/30",
  "lush-gloss": "from-soft-blush via-rose-chrome-light/40 to-soft-blush-light",
  "lash-serum":
    "from-warm-taupe-light/30 via-soft-blush-light to-cream-silk",
};

const productBadges: Record<string, "bestseller" | "new" | "natural"> = {
  "jasmine-gloss": "bestseller",
  "lush-gloss": "bestseller",
  "lash-serum": "new",
};

function getAverageRating(productId: string): number {
  const productReviews = REVIEWS.filter((r) => r.productId === productId);
  if (productReviews.length === 0) return 5;
  return (
    productReviews.reduce((sum, r) => sum + r.rating, 0) /
    productReviews.length
  );
}

// ─── Page Component ──────────────────────────

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const productReviews = REVIEWS.filter((r) => r.productId === product.id);
  const avgRating = getAverageRating(product.id);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id);
  const gradient =
    productGradients[product.slug] ??
    "from-soft-blush-light via-cream-silk to-soft-blush";
  const badge = productBadges[product.slug];

  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images[0] ?? undefined,
    brand: {
      "@type": "Brand",
      name: BRAND.name,
    },
    offers: {
      "@type": "Offer",
      url: `https://lushbyj.com/shop/${product.slug}`,
      priceCurrency: "USD",
      price: product.price.toFixed(2),
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: SHIPPING.standardRate.toFixed(2),
          currency: "USD",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 2,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 3,
            maxValue: 5,
            unitCode: "DAY",
          },
        },
      },
    },
    aggregateRating:
      productReviews.length > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: avgRating.toFixed(1),
            reviewCount: productReviews.length,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
    review: productReviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.date,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
      },
      name: r.title,
      reviewBody: r.body,
    })),
  };

  return (
    <main className="min-h-screen">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.name },
          ]}
        />
      </div>

      {/* Product Detail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left Column - Product Image */}
          <div
            className={`relative aspect-square bg-gradient-to-br ${gradient} rounded-3xl overflow-hidden`}
          >
            {product.images.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-script text-6xl sm:text-7xl text-rose-chrome/25 select-none">
                  {product.name}
                </span>
              </div>
            )}
          </div>

          {/* Right Column - Product Info */}
          <div className="flex flex-col">
            {/* Badge */}
            {badge && <Badge variant={badge} className="mb-3 self-start" />}

            {/* Product Name */}
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-rich-espresso mb-2">
              {product.name}
            </h1>

            {/* Tagline */}
            <p className="font-body text-sm text-warm-taupe mb-4">
              {product.tagline}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={avgRating} size="md" />
              <span className="font-body text-xs text-warm-taupe">
                {avgRating.toFixed(1)} ({productReviews.length}{" "}
                {productReviews.length === 1 ? "review" : "reviews"})
              </span>
            </div>

            {/* Price */}
            <p className="font-display text-3xl font-bold text-rich-espresso mb-2">
              ${product.price.toFixed(2)}
            </p>

            {/* Shipping note */}
            <p className="font-body text-xs text-warm-taupe">
              Free shipping on orders over ${SHIPPING.freeShippingThreshold}
            </p>

            {/* Client Interactive Section */}
            <ProductDetailClient product={product} />

            {/* Shipping & Returns */}
            <div className="mt-8 p-5 bg-soft-blush/20 border border-soft-blush/40 rounded-2xl">
              <h3 className="font-display text-lg font-semibold text-rich-espresso mb-3">
                Shipping &amp; Returns
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#A08880"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 mt-0.5"
                  >
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                  <span className="font-body text-xs text-rich-espresso/70">
                    Ships within 1-2 business days. Delivery in{" "}
                    {SHIPPING.estimatedDays}.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#A08880"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 mt-0.5"
                  >
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                  </svg>
                  <span className="font-body text-xs text-rich-espresso/70">
                    30-day returns on unopened products. Contact
                    hello@lushbyj.com to start a return.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#A08880"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 mt-0.5"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span className="font-body text-xs text-rich-espresso/70">
                    Free shipping on orders over $
                    {SHIPPING.freeShippingThreshold}. 100% cruelty-free.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      {productReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-soft-blush/40">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-rich-espresso mb-2">
              Customer Reviews
            </h2>
            <div className="divider-gold" />
            <div className="flex items-center justify-center gap-3 mt-4">
              <StarRating rating={avgRating} size="lg" />
              <span className="font-body text-sm text-warm-taupe">
                Based on {productReviews.length}{" "}
                {productReviews.length === 1 ? "review" : "reviews"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {productReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}

      {/* You May Also Like */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-soft-blush/40">
          <div className="text-center mb-10">
            <p className="font-script text-xl text-rose-chrome mb-2">
              Discover more
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-rich-espresso mb-2">
              You May Also Like
            </h2>
            <div className="divider-gold" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
