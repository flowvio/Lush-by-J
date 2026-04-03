import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Pinyon_Script } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartDrawer } from "@/components/ui/CartDrawer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lushbyj.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lush by J | Luxury Lip Care & Lash Essentials",
    template: "%s | Lush by J",
  },
  description:
    "Discover Lush by J \u2014 luxury lip glosses crafted with real botanicals and a nourishing lash serum for gorgeous, healthy lashes. Fun, girly, and made to make you glow.",
  keywords: [
    "lip gloss",
    "luxury lip care",
    "lash serum",
    "botanical lip gloss",
    "jasmine lip gloss",
    "shimmer lip gloss",
    "lash growth serum",
    "beauty",
    "Lush by J",
    "clean beauty",
  ],
  authors: [{ name: "Lush by J" }],
  creator: "Lush by J",
  publisher: "Lush by J",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Lush by J",
    title: "Lush by J | Luxury Lip Care & Lash Essentials",
    description:
      "Luxury lip glosses crafted with real botanicals and a nourishing lash serum. Fun, girly, and made to make you glow.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lush by J - Luxury Lip Care & Lash Essentials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lush by J | Luxury Lip Care & Lash Essentials",
    description:
      "Luxury lip glosses crafted with real botanicals and a nourishing lash serum. Fun, girly, and made to make you glow.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} ${pinyon.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
