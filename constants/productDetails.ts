import { IProductDetail, IProductReview } from "@/interface/productDetail";
import { products } from "./productData";



type Extra = Pick<
  IProductDetail,
  "collection" | "longDescription" | "benefits" | "keyIngredients" | "howToUse" | "formulation" | "pairsWith"
> & {
  images?: string[];
  variants?: [size: string, label: string, price: number][];
};

const ing = (name: string, description: string) => ({ name, description });

const sampleReviews: IProductReview[] = [
  { id: "r1", author: "Isha Gupta", rating: 5, comment: "Absorbs cleanly without leaving an oily film.", skinType: "Dry Skin", isVerified: false },
  { id: "r2", author: "Aditi Singh", rating: 5, comment: "No strong scent and layers well under sunscreen.", skinType: "Sensitive Skin", isVerified: false },
];

const details: Record<string, Extra> = {
  "botanical-barrier-serum": {
    collection: "Barrier Care",
    longDescription: "A silky, fragrance-free concentrate combining olive-derived squalane, bio-identical ceramides and soothing centella.",
    benefits: "Eases dry tightness and supports moisture retention for dry, sensitive and combination skin.",
    keyIngredients: [ing("Squalane 10%", "Softens and replenishes."), ing("Ceramides 2%", "Support the skin barrier."), ing("Centella", "Helps soothe.")],
    howToUse: "Press 3 to 4 drops into damp skin, morning and night, before moisturiser.",
    formulation: "Fragrance-free. Glass bottle with dropper.",
    images: ["/assets/serum.jpg", "/assets/serumOil.jpg", "/assets/glassBottle.jpg", "/assets/footer2.jpg"],
    variants: [["30 ml", "Standard", 1499], ["50 ml", "Atelier", 2199]],
    pairsWith: ["ceramide-moisture-cream", "soothing-gel-cleanser", "botanical-glow-toner", "mineral-daily-spf-50"],
  },
  "ceramide-moisture-cream": {
    collection: "Barrier Care",
    longDescription: "A velvety daily cream with oat lipids and five ceramides.",
    benefits: "Comforts dry skin and helps lock in moisture.",
    keyIngredients: [ing("5 Ceramides", "Support the skin barrier."), ing("Oat Lipid", "Softens and comforts.")],
    howToUse: "Massage over face and neck after serum.",
    formulation: "Fragrance-free. 50 ml jar.",
    pairsWith: ["botanical-barrier-serum", "soothing-gel-cleanser", "mineral-daily-spf-50"],
  },
  "soothing-gel-cleanser": {
    collection: "Daily Cleanse",
    longDescription: "A pH-balanced amino acid gel that cleanses without stripping.",
    benefits: "Removes daily buildup while leaving skin comfortable.",
    keyIngredients: [ing("Amino Acid Cleansers", "Gentle foaming."), ing("Glycerin", "Holds hydration.")],
    howToUse: "Lather with water, massage for 30 seconds and rinse.",
    formulation: "150 ml pump bottle.",
    pairsWith: ["botanical-barrier-serum", "ceramide-moisture-cream", "botanical-glow-toner"],
  },
  "mineral-daily-spf-50": {
    collection: "Sun Care",
    longDescription: "A sheer mineral sunscreen with non-nano zinc and a satin finish.",
    benefits: "Daily UV protection for all skin types.",
    keyIngredients: [ing("Non-Nano Zinc Oxide", "Mineral UV filter.")],
    howToUse: "Apply generously as the last morning step and reapply every two hours outdoors.",
    formulation: "50 ml tube.",
    pairsWith: ["ceramide-moisture-cream", "botanical-barrier-serum", "soothing-gel-cleanser"],
  },
  "botanical-glow-toner": {
    collection: "Hydration",
    longDescription: "A refreshing botanical toner that replenishes hydration.",
    benefits: "Preps skin and adds a layer of lightweight moisture.",
    keyIngredients: [ing("Niacinamide", "Helps even the look of skin.")],
    howToUse: "Pat onto clean skin with your hands.",
    formulation: "120 ml bottle.",
    pairsWith: ["soothing-gel-cleanser", "botanical-barrier-serum", "ceramide-moisture-cream"],
  },
  "renewal-eye-cream": {
    collection: "Eye Care",
    longDescription: "A lightweight nourishing cream for the eye area.",
    benefits: "Leaves the eye area looking smoother.",
    keyIngredients: [ing("Niacinamide", "Helps brighten the look of skin.")],
    howToUse: "Tap a small amount around the eyes with your ring finger.",
    formulation: "15 ml tube.",
    pairsWith: ["botanical-barrier-serum", "ceramide-moisture-cream"],
  },
  "overnight-recovery-mask": {
    collection: "Night Ritual",
    longDescription: "A rich overnight treatment that leaves skin soft and replenished.",
    benefits: "Deep comfort for dry or stressed skin.",
    keyIngredients: [ing("Ceramides", "Support the skin barrier."), ing("Squalane", "Softens.")],
    howToUse: "Apply a thin layer at night, two to three times a week.",
    formulation: "75 ml jar.",
    pairsWith: ["soothing-gel-cleanser", "botanical-barrier-serum"],
  },
  "daily-hydration-cleanser": {
    collection: "Daily Cleanse",
    longDescription: "A gentle daily cleanser that leaves skin refreshed.",
    benefits: "A mild everyday cleanse for dry skin.",
    keyIngredients: [ing("Glycerin", "Holds hydration.")],
    howToUse: "Massage onto damp skin and rinse.",
    formulation: "100 ml bottle.",
    pairsWith: ["botanical-glow-toner", "ceramide-moisture-cream"],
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

export function getProductDetail(slug: string): IProductDetail | undefined {
  const product = products.find((item) => item.slug === slug && item.isActive);
  if (!product) return undefined;

  const { images, variants, ...extra } = details[slug];

  return {
    ...product,
    ...extra,
    images: images ?? [product.image],
    variants: (variants ?? [[product.size, "Standard", product.price]]).map(
      ([size, label, price]) => ({
        id: `${product.id}-${size.replace(" ", "")}`,
        size,
        label,
        price,
        inStock: product.inStock,
      })
    ),
    reviewSummary: `Based on ${product.reviewCount} reviews.`,
    reviews: sampleReviews,
  };
}