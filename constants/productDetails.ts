
import {
  IProductDetail,
  IProductReview,
} from "@/interface/productDetail";

import { products } from "./productData";

// ============================================
// PRODUCT DETAIL EXTRA
// ============================================

type Extra = Pick<
  IProductDetail,
  | "collection"
  | "longDescription"
  | "benefits"
  | "keyIngredients"
  | "howToUse"
  | "formulation"
  | "pairsWith"
> & {
  images?: string[];
};

// ============================================
// HELPERS
// ============================================

const ing = (name: string, description: string) => ({
  name,
  description,
});

// ============================================
// SAMPLE REVIEWS
// ============================================

const sampleReviews: IProductReview[] = [
  {
    id: "r1",
    author: "Isha Gupta",
    rating: 5,
    comment: "Absorbs cleanly without leaving an oily film.",
    skinType: "Dry Skin",
    isVerified: false,
  },
  {
    id: "r2",
    author: "Aditi Singh",
    rating: 5,
    comment: "No strong scent and layers well under sunscreen.",
    skinType: "Sensitive Skin",
    isVerified: false,
  },
];

// ============================================
// PRODUCT DETAILS
// ============================================

const details: Record<string, Extra> = {
  "botanical-barrier-serum": {
    collection: "Barrier Care",

    longDescription:
      "A silky, fragrance-free concentrate combining olive-derived squalane, bio-identical ceramides and soothing centella.",

    benefits:
      "Eases dry tightness and supports moisture retention for dry, sensitive and combination skin.",

    keyIngredients: [
      ing("Squalane 10%", "Softens and replenishes."),
      ing("Ceramides 2%", "Support the skin barrier."),
      ing("Centella", "Helps soothe."),
    ],

    howToUse:
      "Press 3 to 4 drops into damp skin, morning and night, before moisturiser.",

    formulation: "Fragrance-free. Glass bottle with dropper.",

    images: [
      "/assets/serum.jpg",
      "/assets/serumOil.jpg",
      "/assets/glassBottle.jpg",
      "/assets/footer2.jpg",
    ],

    pairsWith: [
      "ceramide-moisture-cream",
      "soothing-gel-cleanser",
      "botanical-glow-toner",
      "mineral-daily-spf-50",
    ],
  },

  "ceramide-moisture-cream": {
    collection: "Barrier Care",

    longDescription:
      "A velvety daily cream with oat lipids and five ceramides.",

    benefits:
      "Comforts dry skin and helps lock in moisture.",

    keyIngredients: [
      ing("5 Ceramides", "Support the skin barrier."),
      ing("Oat Lipid", "Softens and comforts."),
    ],

    howToUse:
      "Massage over face and neck after serum.",

    formulation: "Fragrance-free. Available in two jar sizes.",

    pairsWith: [
      "botanical-barrier-serum",
      "soothing-gel-cleanser",
      "mineral-daily-spf-50",
    ],
  },

  "soothing-gel-cleanser": {
    collection: "Daily Cleanse",

    longDescription:
      "A pH-balanced amino acid gel that cleanses without stripping.",

    benefits:
      "Removes daily buildup while leaving skin comfortable.",

    keyIngredients: [
      ing("Amino Acid Cleansers", "Gentle foaming."),
      ing("Glycerin", "Holds hydration."),
    ],

    howToUse:
      "Lather with water, massage for 30 seconds and rinse.",

    formulation: "Gentle gel cleanser with a pump dispenser.",

    pairsWith: [
      "botanical-barrier-serum",
      "ceramide-moisture-cream",
      "botanical-glow-toner",
    ],
  },

  "mineral-daily-spf-50": {
    collection: "Sun Care",

    longDescription:
      "A sheer mineral sunscreen with non-nano zinc and a satin finish.",

    benefits:
      "Daily UV protection for all skin types.",

    keyIngredients: [
      ing("Non-Nano Zinc Oxide", "Mineral UV filter."),
    ],

    howToUse:
      "Apply generously as the last morning step and reapply every two hours outdoors.",

    formulation: "Mineral sunscreen in a convenient tube.",

    pairsWith: [
      "ceramide-moisture-cream",
      "botanical-barrier-serum",
      "soothing-gel-cleanser",
    ],
  },

  "botanical-glow-toner": {
    collection: "Hydration",

    longDescription:
      "A refreshing botanical toner that replenishes hydration.",

    benefits:
      "Preps skin and adds a layer of lightweight moisture.",

    keyIngredients: [
      ing("Niacinamide", "Helps even the look of skin."),
    ],

    howToUse:
      "Pat onto clean skin with your hands.",

    formulation: "Lightweight hydrating toner.",

    pairsWith: [
      "soothing-gel-cleanser",
      "botanical-barrier-serum",
      "ceramide-moisture-cream",
    ],
  },

  "renewal-eye-cream": {
    collection: "Eye Care",

    longDescription:
      "A lightweight nourishing cream for the eye area.",

    benefits:
      "Leaves the eye area looking smoother.",

    keyIngredients: [
      ing("Niacinamide", "Helps brighten the look of skin."),
    ],

    howToUse:
      "Tap a small amount around the eyes with your ring finger.",

    formulation: "Lightweight eye cream in a precision tube.",

    pairsWith: [
      "botanical-barrier-serum",
      "ceramide-moisture-cream",
    ],
  },

  "overnight-recovery-mask": {
    collection: "Night Ritual",

    longDescription:
      "A rich overnight treatment that leaves skin soft and replenished.",

    benefits:
      "Deep comfort for dry or stressed skin.",

    keyIngredients: [
      ing("Ceramides", "Support the skin barrier."),
      ing("Squalane", "Softens."),
    ],

    howToUse:
      "Apply a thin layer at night, two to three times a week.",

    formulation: "Rich overnight treatment in a jar.",

    pairsWith: [
      "soothing-gel-cleanser",
      "botanical-barrier-serum",
    ],
  },

  "daily-hydration-cleanser": {
    collection: "Daily Cleanse",

    longDescription:
      "A gentle daily cleanser that leaves skin refreshed.",

    benefits:
      "A mild everyday cleanse for dry skin.",

    keyIngredients: [
      ing("Glycerin", "Holds hydration."),
    ],

    howToUse:
      "Massage onto damp skin and rinse.",

    formulation: "Gentle everyday cleanser.",

    pairsWith: [
      "botanical-glow-toner",
      "ceramide-moisture-cream",
    ],
  },

  "essential-travel-skincare-kit": {
    collection: "Travel & Gift Sets",

    longDescription:
      "A thoughtfully curated three-step skincare ritual featuring cleansing, hydration, and barrier care essentials.",

    benefits:
      "A convenient skincare routine designed to keep skin cleansed, hydrated, and comfortable while travelling.",

    keyIngredients: [
      ing("Squalane", "Helps soften and replenish the skin."),
      ing("Ceramides", "Support the skin's moisture barrier."),
    ],

    howToUse:
      "Start with the cleanser, follow with the serum, and finish with the moisturiser.",

    formulation: "Three-piece skincare set.",

    images: [
      "/assets/ritual-set.jpg",
      "/assets/beautySet.jpg",
      "/assets/set.jpg",
    ],

    pairsWith: [
      "botanical-barrier-serum",
      "ceramide-moisture-cream",
      "soothing-gel-cleanser",
    ],
  },
};

// ============================================
// GET PRODUCT DETAIL
// ============================================

export function getProductDetail(
  slug: string,
): IProductDetail | undefined {
  const product = products.find(
    (item) => item.slug === slug && item.isActive,
  );

  if (!product) return undefined;

  const detail = details[slug];

  if (!detail) return undefined;

  return {
    ...product,
    ...detail,

    // Use detail images or fall back to product image
    images: detail.images ?? [product.image],

    // Variants contain all size, pricing and stock information
    variants: product.variants,

    reviewSummary: `Based on ${product.reviewCount} reviews.`,

    reviews: sampleReviews,
  };
}
