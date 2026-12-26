
import type { Metadata } from "next";
import PolicyPage from "@/components/general/policyPage";

export const metadata: Metadata = { title: "Terms & Conditions | Skincare" };

const SECTIONS = [
  {
    title: "Storefront & Product Use",
    body: "Skincare provides cosmetic topical formulations intended for daily external use. Product descriptions and ingredient spotlights are for information only and are not medical advice.",
  },
  {
    title: "Pricing, Coupons & Tiered Freebies",
    body: "All prices are listed in Indian Rupees (₹). Promotional codes (such as WELCOME10 and BARRIER20) apply before tax and cannot be combined unless stated. Complimentary freebies (₹999+, ₹2,999+, ₹4,999+) are awarded on the qualifying merchandise subtotal.",
  },
  {
    title: "Orders & Cancellations",
    body: "You may modify or cancel an order within 60 minutes of placing it by contacting concierge@skincare-studio.com. Once dispatched, orders are covered by our 30-day return policy.",
  },
  {
    title: "Intellectual Property",
    body: "All editorial photography, formulation copy and packaging designs on this storefront belong to Skincare.",
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Storefront Terms"
      title="Terms & Conditions"
      meta="Effective Date: December 2026"
      sections={SECTIONS}
    />
  );
}