import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Lush by J team. Questions about orders, products, or anything else? We would love to hear from you.",
  openGraph: {
    title: "Contact Us | Lush by J",
    description:
      "Reach out to the Lush by J team with questions about orders, products, or partnerships.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
