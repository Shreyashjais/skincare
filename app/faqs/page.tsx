import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/general/faqAccordion";

export const metadata: Metadata = { title: "FAQs | Skincare" };

const GROUPS = [
  {
    title: "Orders & Shipping",
    items: [
      { question: "How long does delivery take?", answer: "Express orders arrive in 2–3 business days and standard ground in 4–6 business days." },
      { question: "Is shipping free?", answer: "Express shipping is free on orders over ₹999. Standard ground costs ₹99 on orders up to ₹999." },
      { question: "Can I change or cancel my order?", answer: "Yes, within 60 minutes of placing it. Write to concierge@skincare-studio.com with your order number." },
    ],
  },
  {
    title: "Products & Skin",
    items: [
      { question: "Are the products suitable for sensitive skin?", answer: "Our formulas are made with barrier care in mind. Check each product’s ingredients and patch test first. If you have a skin condition, ask a dermatologist." },
      { question: "In what order should I apply them?", answer: "Cleanser, toner, serum, then moisturiser. In the morning, finish with sunscreen." },
    ],
  },
  {
    title: "Returns & Refunds",
    items: [
      { question: "What is your return policy?", answer: "If your skin is not visibly calmer within 30 days of delivery, contact us for a return label and full refund." },
      { question: "How do I start a return?", answer: "Email concierge@skincare-studio.com with your order number." },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <header className="text-center">
        <p className="text-[11px] font-bold uppercase text-secondary">Support</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl text-text">Frequently Asked Questions</h1>
        <p className="mt-3 text-sm text-secondary">Answers about orders, products and returns.</p>
      </header>

      {GROUPS.map((group) => (
        <section key={group.title} className="mt-10">
          <h2 className="mb-3 font-display text-xl text-text">{group.title}</h2>
          <FaqAccordion items={group.items} />
        </section>
      ))}

      <div className="mt-12 border border-outline-variant bg-surface-container p-6 text-center">
        <p className="font-display text-xl text-text">Still have a question?</p>
        <Link href="mailto:concierge@skincare-studio.com" className="mt-4 inline-block bg-primary px-6 py-3 text-xs font-bold text-white hover:bg-primary-container">
          Email Us
        </Link>
      </div>
    </div>
  );
}