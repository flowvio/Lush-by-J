import type { Metadata } from "next";
import PoliciesContent from "@/components/policies/PoliciesContent";

export const metadata: Metadata = {
  title: "Policies",
  description:
    "Read the Lush by J privacy policy, terms of service, and return policy. We believe in full transparency with our customers.",
  openGraph: {
    title: "Policies | Lush by J",
    description:
      "Privacy policy, terms of service, and return policy for Lush by J.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function PoliciesPage() {
  return <PoliciesContent />;
}
