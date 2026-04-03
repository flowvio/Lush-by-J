import type { Metadata } from "next";
import CartContent from "@/components/cart/CartContent";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review the items in your Lush by J shopping cart. Luxury lip glosses and lash essentials crafted with real botanicals.",
  openGraph: {
    title: "Shopping Cart | Lush by J",
    description:
      "Review your Lush by J cart. Luxury lip care and lash essentials made to make you glow.",
  },
};

export default function CartPage() {
  return <CartContent />;
}
