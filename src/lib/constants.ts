/* ============================================
   Lush by J - Constants & Type Definitions
   ============================================ */

// ─── Types & Interfaces ───────────────────────

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: "lip-gloss" | "lash-care";
  benefits: string[];
  ingredients: string;
  usage: string;
  images: string[];
  inStock: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  productId: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
}

// ─── Brand ────────────────────────────────────

export const BRAND = {
  name: "Lush by J",
  tagline: "Glow Different",
  description:
    "Luxury lip care and lash essentials crafted with real botanicals. Fun, girly, and made to make you glow.",
  colors: {
    roseChrome: "#D4878F",
    softBlush: "#F2D4D7",
    champagneGold: "#C9A96E",
    creamSilk: "#FFF5EF",
    richEspresso: "#2B1B17",
    warmTaupe: "#A08880",
  },
  fonts: {
    display: "Cormorant Garamond",
    body: "Montserrat",
    script: "Pinyon Script",
  },
  social: {
    instagram: "https://instagram.com/lushbyj",
    tiktok: "https://tiktok.com/@lushbyj",
    facebook: "https://facebook.com/lushbyj",
    email: "hello@lushbyj.com",
  },
} as const;

// ─── Navigation ───────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

// ─── Products ─────────────────────────────────

export const PRODUCTS: Product[] = [
  {
    id: "jasmine-gloss",
    slug: "jasmine-gloss",
    name: "Jasmine",
    tagline: "Botanical clarity for your lips",
    description:
      "Clear gloss with real jasmine leaves in each tube. Heals lips and promotes a positive mood. Our signature Jasmine gloss combines luxurious botanical extracts with a buttery-smooth formula that leaves your lips feeling nourished and looking radiant. Each tube contains real jasmine petals suspended in our proprietary clear base for a one-of-a-kind glossy finish.",
    price: 20,
    category: "lip-gloss",
    benefits: [
      "Heals and moisturizes dry, cracked lips",
      "Real jasmine leaves in every tube",
      "Promotes a calm, positive mood with natural aromatherapy",
      "Non-sticky, buttery-smooth formula",
      "Long-lasting glossy finish",
      "Pairs beautifully over any lip color or worn alone",
    ],
    ingredients:
      "Polybutene, Hydrogenated Polyisobutene, Ethylhexyl Palmitate, Silica Dimethyl Silylate, Jasminum Officinale (Jasmine) Flower Extract, Tocopheryl Acetate (Vitamin E), Jojoba Seed Oil, Flavor, Mica",
    usage:
      "Apply directly to clean lips or layer over your favorite lipstick. Reapply as desired throughout the day for continuous hydration and shine.",
    images: ["/images/products/jasmine-gloss.png"],
    inStock: true,
  },
  {
    id: "lush-gloss",
    slug: "lush-gloss",
    name: "Lush",
    tagline: "Pink shimmer for every occasion",
    description:
      "Pink tint with shimmer. Fun for a night out, perfect to pair with colored lips. Our Lush gloss delivers the perfect rosy tint infused with ultra-fine shimmer particles that catch the light with every smile. Whether you are heading to brunch or a night on the town, Lush adds that effortless glow that turns heads.",
    price: 20,
    category: "lip-gloss",
    benefits: [
      "Beautiful pink tint with light-catching shimmer",
      "Perfect for a night out or everyday glam",
      "Pairs beautifully with colored lipsticks",
      "Hydrating formula keeps lips soft all day",
      "Buildable color from sheer to bold",
      "Ultra-fine shimmer for a luxurious finish",
    ],
    ingredients:
      "Polybutene, Hydrogenated Polyisobutene, Ethylhexyl Palmitate, Silica Dimethyl Silylate, Mica, Titanium Dioxide, Iron Oxides, Tocopheryl Acetate (Vitamin E), Jojoba Seed Oil, Flavor",
    usage:
      "Glide onto lips for a sheer wash of pink shimmer. Layer for more intensity. Wear alone or over your favorite lip liner and lipstick combo.",
    images: ["/images/products/lush-gloss.png"],
    inStock: true,
  },
  {
    id: "lash-serum",
    slug: "lash-serum",
    name: "Lash Serum",
    tagline: "Nourish your natural lashes",
    description:
      "Promotes healthy lash growth. Great for lash retention care between extension appointments. Our advanced Lash Serum is formulated with biotin, peptides, and nourishing botanicals to strengthen and condition your natural lashes from root to tip. See visibly fuller, longer-looking lashes in as little as four weeks.",
    price: 20,
    category: "lash-care",
    benefits: [
      "Promotes healthy, natural lash growth",
      "Perfect for lash retention between extension appointments",
      "Strengthens and conditions lashes from root to tip",
      "Visible results in as little as 4 weeks",
      "Lightweight, non-irritating formula",
      "Easy-to-use precision applicator",
    ],
    ingredients:
      "Water, Biotin, Myristoyl Pentapeptide-17, Panthenol (Vitamin B5), Sodium Hyaluronate, Pumpkin Seed Extract, Red Clover Extract, Glycerin, Phenoxyethanol, Ethylhexylglycerin",
    usage:
      "Apply a thin line along the upper lash line each evening on clean, dry lashes. Use consistently for best results. Avoid rubbing eyes after application. For use with or without lash extensions.",
    images: ["/images/products/lash-serum.png"],
    inStock: true,
  },
];

// ─── Reviews ──────────────────────────────────

export const REVIEWS: Review[] = [
  {
    id: "review-1",
    author: "Aisha M.",
    rating: 5,
    date: "2026-03-15",
    productId: "jasmine-gloss",
    title: "Obsessed with the jasmine leaves!",
    body: "I literally cannot stop looking at this gloss. The real jasmine leaves inside are so pretty, and it makes my lips feel SO soft. It smells amazing too. Already ordered two more as gifts for my friends.",
    verified: true,
  },
  {
    id: "review-2",
    author: "Taylor R.",
    rating: 5,
    date: "2026-03-10",
    productId: "lush-gloss",
    title: "Perfect pink shimmer",
    body: "This is hands down the best gloss I have ever tried. The shimmer is so fine and elegant, not chunky at all. I wore it to dinner last weekend and got so many compliments. It layers beautifully over my favorite lip liner.",
    verified: true,
  },
  {
    id: "review-3",
    author: "Jasmine K.",
    rating: 5,
    date: "2026-02-28",
    productId: "lash-serum",
    title: "My lashes have never looked better",
    body: "I started using this between my lash extension fills and the difference is incredible. My natural lashes are so much stronger and longer. My lash tech even noticed the improvement! Worth every penny.",
    verified: true,
  },
  {
    id: "review-4",
    author: "Mia L.",
    rating: 4,
    date: "2026-02-20",
    productId: "jasmine-gloss",
    title: "Beautiful and hydrating",
    body: "I love how this gloss heals my dry lips while looking gorgeous. The jasmine scent is subtle and calming. Only wish it came in a bigger tube because I use it constantly!",
    verified: true,
  },
  {
    id: "review-5",
    author: "Brianna C.",
    rating: 5,
    date: "2026-02-14",
    productId: "lush-gloss",
    title: "My go-to gloss now",
    body: "I bought this for Valentine's Day and it was the perfect finishing touch. The pink tint is so flattering and the formula is not sticky at all. I have repurchased twice already. This brand is the real deal.",
    verified: true,
  },
  {
    id: "review-6",
    author: "Destiny W.",
    rating: 5,
    date: "2026-01-30",
    productId: "lash-serum",
    title: "Game changer for lash extensions",
    body: "As someone who gets lash extensions regularly, this serum has been a game changer. My natural lashes used to be so thin between fills. After a month of using this, they are visibly thicker and my extensions last so much longer.",
    verified: true,
  },
  {
    id: "review-7",
    author: "Kayla N.",
    rating: 5,
    date: "2026-01-22",
    productId: "jasmine-gloss",
    title: "The prettiest gloss I own",
    body: "Everything about this product screams luxury. The packaging, the real botanicals, the smooth formula. I keep it in my purse and reapply all day. My lips have never been softer or shinier.",
    verified: true,
  },
  {
    id: "review-8",
    author: "Sofia G.",
    rating: 4,
    date: "2026-01-15",
    productId: "lush-gloss",
    title: "So fun and girly!",
    body: "The shimmer in this gloss gives the most gorgeous glow. It is the perfect finishing touch for any makeup look. I love how it is buildable too. Light for daytime, extra layers for a night out. So versatile!",
    verified: true,
  },
];

// ─── FAQ ──────────────────────────────────────

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What makes Lush by J glosses different from other lip glosses?",
    answer:
      "Our glosses are crafted with real botanical ingredients, including actual jasmine leaves in our Jasmine gloss. We focus on formulas that not only look beautiful but actively nourish and heal your lips. Every product is designed to be non-sticky, long-lasting, and luxurious.",
  },
  {
    id: "faq-2",
    question: "Are your products cruelty-free and vegan?",
    answer:
      "Yes! All Lush by J products are 100% cruelty-free. We never test on animals, and we are committed to creating beauty products you can feel good about using.",
  },
  {
    id: "faq-3",
    question: "How long does shipping take?",
    answer:
      "Orders typically ship within 1-2 business days. Standard shipping takes 3-5 business days within the US. Expedited shipping options are available at checkout.",
  },
  {
    id: "faq-4",
    question: "Can I use the Lash Serum with lash extensions?",
    answer:
      "Absolutely! Our Lash Serum is specifically formulated to be safe for use with lash extensions. It helps strengthen your natural lashes and can improve extension retention. Apply to your natural lash line as directed.",
  },
  {
    id: "faq-5",
    question: "How long until I see results from the Lash Serum?",
    answer:
      "Most customers notice visible improvement in lash length and thickness within 4-6 weeks of consistent daily use. For best results, apply every evening to clean, dry lashes.",
  },
  {
    id: "faq-6",
    question: "What is your return policy?",
    answer:
      "We want you to love your Lush by J products. If you are not completely satisfied, you may return unopened products within 30 days of delivery for a full refund. Please contact us at hello@lushbyj.com to initiate a return.",
  },
  {
    id: "faq-7",
    question: "Do you offer international shipping?",
    answer:
      "Currently, we ship within the United States. International shipping is coming soon! Follow us on Instagram @lushbyj for updates on when we expand our shipping destinations.",
  },
  {
    id: "faq-8",
    question: "Can I layer the Jasmine gloss over lipstick?",
    answer:
      "Yes! Both the Jasmine and Lush glosses are designed to be worn alone or layered over your favorite lip color. The Jasmine gloss adds a beautiful clear shine, while Lush adds a pink shimmer that pairs perfectly with any lip look.",
  },
];

// ─── Shipping ─────────────────────────────────

export const SHIPPING = {
  standardRate: 5.99,
  freeShippingThreshold: 50,
  estimatedDays: "3-5 business days",
} as const;
